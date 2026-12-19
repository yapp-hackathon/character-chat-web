import { useCallback, useEffect, useState } from 'react'

import { getRoomState, updateRoomState, useRoomState } from '@/stores/chat-inbox'
import type { CharacterExpression, ChatMessage, ChatRoom, ChatScenario, ChatSession } from '@/types/chat'
import { isChatTurn, recentMessageCount, type ChatTurn, type LiveMessage } from '@/types/chat-api'

import { advanceChatSession, createChatSession, isLiveMessage, personalizeChatText, readChatSession, saveChatSession } from '@/features/chat/chat-session'

const expressions: Record<ChatTurn['mood'], CharacterExpression> = {
  neutral: 'smile', warm: 'beaming', playful: 'wink', flustered: 'surprised', guarded: 'pout',
}

function recentHistory(messages: readonly ChatMessage[]): LiveMessage[] {
  return messages.filter(isLiveMessage).slice(-recentMessageCount).map(message => ({
    role: message.role === 'user' ? 'user' : 'assistant', content: message.content,
  }))
}

export function useChatSession(room: ChatRoom, scenario: ChatScenario) {
  const state = useRoomState(room.id)
  const [initial] = useState(() => state.session ?? readChatSession(room, scenario))
  const session = state.session ?? initial
  const waiting = !!state.request
  const typing = session.queue.length > 0
  const live = room.characterId === 'luna' && session.turn >= scenario.replies.length

  const setSession = useCallback((next: ChatSession, unreadId?: string | null) => {
    updateRoomState(room.id, {
      session: next,
      saveFailed: !saveChatSession(room.id, next, scenario),
      ...(unreadId !== undefined && { unreadId }),
    })
  }, [room.id, scenario])

  useEffect(() => {
    if (!typing) return
    const timer = window.setTimeout(() => setSession(advanceChatSession(session)), 55)
    return () => window.clearTimeout(timer)
  }, [session, setSession, typing])

  async function send(content: string) {
    const text = content.trim()
    if (!text || typing || getRoomState(room.id).request) return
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
    updateRoomState(room.id, { request: controller, failure: undefined })
    const id = session.messages.length
    const user: ChatMessage = { id: `live-user-${id}`, role: 'user', content: text }
    const messages = [...session.messages, user]
    setSession({ ...session, pendingText: text })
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
        if (response.status === 429 || data?.reason === 'limit') updateRoomState(room.id, { failure: 'limit' })
        else if (data?.reason === 'timeout') updateRoomState(room.id, { failure: 'timeout' })
        return
      }
      const reply: ChatMessage = {
        id: `live-reply-${id}`, role: 'character', content: data.reply, expression: expressions[data.mood],
      }
      setSession({
        ...session, messages: [...messages, reply], pendingText: undefined, updatedAt: Date.now(),
        strikeCount: (session.strikeCount ?? 0) + (data.guardrail === 'none' ? 0 : 1),
        affinity: Math.max(0, Math.min(100, (session.affinity ?? 50) + data.affinityDelta)),
      }, reply.id)
    } catch {
      if (getRoomState(room.id).request === controller && controller.signal.reason === 'timeout') updateRoomState(room.id, { failure: 'timeout' })
    } finally {
      window.clearTimeout(timer)
      if (getRoomState(room.id).request === controller) updateRoomState(room.id, { request: undefined })
    }
  }

  function restart() {
    getRoomState(room.id).request?.abort()
    updateRoomState(room.id, { request: undefined, failure: undefined })
    setSession(createChatSession(room, scenario), null)
  }

  const messages: readonly ChatMessage[] = session.pendingText
    ? [...session.messages, { id: `live-user-${session.messages.length}`, role: 'user', content: session.pendingText }]
    : session.messages
  return {
    session, messages, waiting, streaming: waiting || typing, send, restart, saveFailed: state.saveFailed,
    failure: session.pendingText && !waiting ? state.failure ?? 'unavailable' : null,
    finished: !live && session.turn >= scenario.replies.length && !typing,
  }
}
