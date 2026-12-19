import { useEffect, useState } from 'react'

import type { ChatRoom, ChatScenario } from '@/types/chat'

import { advanceChatSession, createChatSession, readChatSession, saveChatSession } from '@/features/chat/chat-session'

export function useChatSession(room: ChatRoom, scenario: ChatScenario) {
  const [session, setSession] = useState(() => readChatSession(room, scenario))
  const [saveFailed, setSaveFailed] = useState(false)
  const streaming = session.queue.length > 0

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setSaveFailed(!saveChatSession(room.id, session))
    }, 0)
    return () => {
      window.clearTimeout(timer)
      saveChatSession(room.id, session)
    }
  }, [room.id, session])

  useEffect(() => {
    if (!streaming) return
    const timer = window.setInterval(() => setSession(advanceChatSession), 35)
    return () => window.clearInterval(timer)
  }, [streaming])

  function send(content: string) {
    setSession(current => {
      const reply = scenario.replies[current.turn]
      if (current.queue.length || !reply || !content.trim()) return current
      return {
        messages: [...current.messages, { id: `user-${current.turn}`, role: 'user', content: content.trim() }],
        turn: current.turn + 1,
        queue: reply.map((line, index) => ({ ...line, id: `reply-${current.turn}-${index}` })),
      }
    })
  }

  function restart() {
    setSession(createChatSession(room, scenario))
  }

  return { session, streaming, send, restart, saveFailed, finished: session.turn >= scenario.replies.length && !streaming }
}
