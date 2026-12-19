export const moods = ['neutral', 'warm', 'playful', 'flustered', 'guarded'] as const
export const guardrails = ['none', 'abuse', 'pii', 'jailbreak', 'off_topic'] as const
export const maxMessageLength = 600
export const recentMessageCount = 8

export type LiveMessage = {
  readonly role: 'user' | 'assistant'
  readonly content: string
}

export type ChatTurn = {
  readonly reply: string
  readonly mood: typeof moods[number]
  readonly guardrail: typeof guardrails[number]
  readonly affinityDelta: number
}

export type ChatFailure = 'unavailable' | 'timeout' | 'limit'

export function isChatTurn(value: unknown): value is ChatTurn {
  if (!value || typeof value !== 'object') return false
  const turn = value as ChatTurn
  return typeof turn.reply === 'string' && !!turn.reply.trim() && turn.reply.length <= maxMessageLength
    && moods.includes(turn.mood) && guardrails.includes(turn.guardrail) && Number.isInteger(turn.affinityDelta)
}
