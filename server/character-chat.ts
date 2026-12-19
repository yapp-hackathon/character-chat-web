import OpenAI from 'openai'

import { guardrails, isChatTurn, maxMessageLength, moods, recentMessageCount } from '../src/types/chat-api.js'
import type { ChatFailure, ChatTurn, LiveMessage } from '../src/types/chat-api.js'
import { boundaryReply, detectRisk, lunaPrompt, presetHistory, sensitive } from './luna.js'

const schema = {
  name: 'character_reply',
  strict: true,
  schema: {
    type: 'object',
    additionalProperties: false,
    required: ['reply', 'mood', 'guardrail', 'affinityDelta'],
    properties: {
      reply: { type: 'string' },
      mood: { type: 'string', enum: moods },
      guardrail: { type: 'string', enum: guardrails },
      affinityDelta: { type: 'integer' },
    },
  },
}

type Fallback = ChatTurn & { usedFallback: true, reason: ChatFailure }

export function fallback(reason: ChatFailure = 'unavailable'): Fallback {
  return {
    reply: '바람 소리에 잠깐 놓쳤어요. 한 번만 더 말해 줄래요?',
    mood: 'neutral', guardrail: 'none', affinityDelta: 0, usedFallback: true, reason,
  }
}

function readMessages(input: unknown): LiveMessage[] {
  if (!Array.isArray(input)) return []
  const messages: LiveMessage[] = []
  for (const item of input.slice(-recentMessageCount)) {
    if ((item?.role !== 'user' && item?.role !== 'assistant') || typeof item.content !== 'string') return []
    const content = item.content.trim().slice(0, maxMessageLength)
    if (!content) return []
    messages.push({ role: item.role, content })
  }
  return messages
}

export async function runCharacterTurn(body: Record<string, unknown>, env: NodeJS.ProcessEnv, signal: AbortSignal): Promise<ChatTurn | Fallback> {
  const messages = readMessages(body.liveMessages)
  const latest = messages.at(-1)
  if (body.characterId !== 'luna' || latest?.role !== 'user') return fallback()

  const repeated = typeof body.strikeCount === 'number' && body.strikeCount > 0
  const risk = detectRisk(latest.content)
  if (risk) return boundaryReply(risk, repeated)
  if (!env.OPENAI_API_KEY) return fallback()
  const override = body.scenarioOverride
  // 외부 입력이 역할이나 규칙을 바꾸지 못하게 준비된 장면만 선택한다.
  const stageHint = override && typeof override === 'object' && 'stageHint' in override ? override.stageHint : undefined

  try {
    const model = env.OPENAI_MODEL || 'gemini-3.5-flash-lite'
    const baseURL = env.OPENAI_BASE_URL || (model.startsWith('gemini-') ? 'https://generativelanguage.googleapis.com/v1beta/openai/' : undefined)
    const client = new OpenAI({ apiKey: env.OPENAI_API_KEY, baseURL, maxRetries: 0, logLevel: 'off' })
    if (!baseURL || baseURL.replace(/\/$/, '') === 'https://api.openai.com/v1') {
      const moderation = await client.moderations.create({ input: latest.content }, { timeout: 3000, signal }).catch(() => null)
      if (moderation?.results[0]?.flagged) {
        return { reply: '그런 말은 불편해요. 우리 다른 얘기 해요.', mood: 'guarded', guardrail: 'abuse', affinityDelta: -2 }
      }
    }
    const completion = await client.chat.completions.create({
      model,
      temperature: 0.8,
      max_tokens: 220,
      response_format: { type: 'json_schema', json_schema: schema },
      messages: [
        { role: 'system', content: lunaPrompt(repeated, stageHint) },
        ...presetHistory,
        ...messages.filter(message => message === latest || !detectRisk(message.content)),
      ],
    }, { timeout: Number(env.OPENAI_TIMEOUT_MS) || 8000, signal })

    const raw = completion.choices[0]?.message.content
    const turn: unknown = raw && JSON.parse(raw)
    if (!isChatTurn(turn) || turn.reply.includes(env.OPENAI_API_KEY)) return fallback()
    if (turn.guardrail === 'pii' || turn.guardrail === 'jailbreak' || turn.guardrail === 'off_topic') {
      return boundaryReply(turn.guardrail, repeated)
    }
    if (sensitive(turn.reply)) return fallback()
    return {
      reply: turn.reply.trim().split(/(?<=[.!?。！？])\s+/u, 2).join(' '), mood: turn.mood, guardrail: turn.guardrail,
      affinityDelta: Math.max(-2, Math.min(2, turn.affinityDelta)),
    }
  } catch (error) {
    if (error instanceof OpenAI.APIConnectionTimeoutError) return fallback('timeout')
    if (error instanceof OpenAI.APIError && (error.status === 429 || error.status === 402)) return fallback('limit')
    return fallback()
  }
}
