import { useCallback, useEffect, useRef, useState } from 'react'

import type { CharacterExpression, ChatMessage, ChatRoom, ChatScenario, ChatSession } from '@/types/chat'
import { isChatTurn, recentMessageCount, type ChatFailure, type ChatTurn, type LiveMessage } from '@/types/chat-api'

import { advanceChatSession, createChatSession, personalizeChatText, readChatSession, saveChatSession } from '@/features/chat/chat-session'

const expressions: Record<ChatTurn['mood'], CharacterExpression> = {
  neutral: 'smile', warm: 'beaming', playful: 'wink', flustered: 'surprised', guarded: 'pout',
}

function recentHistory(messages: readonly ChatMessage[]): LiveMessage[] {
  return messages.filter(message => message.id.startsWith('live-')).slice(-recentMessageCount).map(message => ({
    role: message.role === 'user' ? 'user' : 'assistant', content: message.content,
  }))
}

export function useChatSession(room: ChatRoom, scenario: ChatScenario) {
  const [session, updateSession] = useState(() => readChatSession(room, scenario))
  const [saveFailed, setSaveFailed] = useState(false)
  const [waiting, setWaiting] = useState(false)
  const [failure, setFailure] = useState<ChatFailure>('unavailable')
  const request = useRef<AbortController | null>(null)
  const typing = session.queue.length > 0
  const live = room.characterId === 'luna' && session.turn >= scenario.replies.length

  useEffect(() => () => request.current?.abort(), [])

  const setSession = useCallback((next: ChatSession) => {
    updateSession(next)
    setSaveFailed(!saveChatSession(room.id, next, scenario.storageVersion))
  }, [room.id, scenario.storageVersion])

  useEffect(() => {
    if (!typing) return
    const timer = window.setTimeout(() => setSession(advanceChatSession(session)), 55)
    return () => window.clearTimeout(timer)
  }, [session, setSession, typing])

  async function send(content: string) {
    const text = content.trim()
    if (!text || typing || request.current) return
    if (!live) {
      const reply = scenario.replies[session.turn]
      if (reply) setSession({
        ...session,
        messages: [...session.messages, { id: `user-${session.turn}`, role: 'user', content: text }],
        turn: session.turn + 1,
        queue: reply.map((line, index) => ({ ...line, content: personalizeChatText(line.content), id: `reply-${session.turn}-${index}` })),
      })
      return
    }

    const controller = new AbortController()
    request.current = controller
    const id = session.messages.length
    const user: ChatMessage = { id: `live-user-${id}`, role: 'user', content: text }
    const messages = [...session.messages, user]
    setSession({ ...session, pendingText: text })
    setWaiting(true)
    setFailure('unavailable')
    const timer = window.setTimeout(() => controller.abort('timeout'), 13_000)
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          characterId: room.characterId,
          liveMessages: recentHistory(messages),
          strikeCount: session.strikeCount ?? 0,
          scenarioOverride: { stageHint: (session.affinity ?? 50) >= 60 ? 'close' : 'rooftop' },
        }),
      })
      const data = await response.json()
      if (controller.signal.aborted) return
      if (!response.ok || data?.usedFallback || !isChatTurn(data)) {
        if (response.status === 429 || data?.reason === 'limit') setFailure('limit')
        else if (data?.reason === 'timeout') setFailure('timeout')
        return
      }
      const reply: ChatMessage = {
        id: `live-reply-${id}`, role: 'character', content: data.reply, expression: expressions[data.mood],
      }
      setSession({
        ...session, messages: [...messages, reply], pendingText: undefined, updatedAt: Date.now(),
        strikeCount: (session.strikeCount ?? 0) + (data.guardrail === 'none' ? 0 : 1),
        affinity: Math.max(0, Math.min(100, (session.affinity ?? 50) + data.affinityDelta)),
      })
    } catch {
      if (controller.signal.reason === 'timeout') setFailure('timeout')
    } finally {
      window.clearTimeout(timer)
      if (request.current === controller && (!controller.signal.aborted || controller.signal.reason === 'timeout')) {
        request.current = null
        setWaiting(false)
      }
    }
  }

  function restart() {
    request.current?.abort()
    request.current = null
    setWaiting(false)
    setSession(createChatSession(room, scenario))
  }

  const messages: readonly ChatMessage[] = session.pendingText
    ? [...session.messages, { id: `live-user-${session.messages.length}`, role: 'user', content: session.pendingText }]
    : session.messages
  return {
    session, messages, waiting, streaming: waiting || typing, send, restart, saveFailed,
    failure: session.pendingText && !waiting ? failure : null,
    finished: !live && session.turn >= scenario.replies.length && !typing,
  }
}
