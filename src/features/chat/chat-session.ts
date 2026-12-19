import type { ChatMessage, ChatRoom, ChatScenario, ChatSession } from '@/types/chat'

export function createChatSession(room: ChatRoom, scenario: ChatScenario): ChatSession {
  return {
    messages: [
      { id: 'opening', role: 'narration', content: scenario.opening },
      { id: 'greeting', role: 'character', content: room.lastMessage, expression: 'calm' },
    ],
    turn: 0,
    queue: [],
  }
}

function isMessage(value: unknown): value is ChatMessage {
  if (!value || typeof value !== 'object') return false
  const item = value as Record<string, unknown>
  return typeof item.id === 'string' && typeof item.content === 'string'
    && ['character', 'narration', 'user'].includes(String(item.role))
    && (item.expression === undefined || ['calm', 'happy', 'surprised'].includes(String(item.expression)))
}

export function readChatSession(room: ChatRoom, scenario: ChatScenario): ChatSession {
  try {
    const stored = JSON.parse(localStorage.getItem(`character-chat:v1:${room.id}`) ?? 'null')
    if (stored && Number.isInteger(stored.turn) && stored.turn >= 0 && stored.turn <= scenario.replies.length
      && Array.isArray(stored.messages) && stored.messages.length >= 2 && stored.messages.every(isMessage)
      && Array.isArray(stored.queue) && stored.queue.every(isMessage)) return stored
  } catch { /* 저장소가 없거나 데이터가 손상되면 첫 장면으로 시작한다. */ }
  return createChatSession(room, scenario)
}

export function saveChatSession(roomId: string, session: ChatSession): boolean {
  try {
    localStorage.setItem(`character-chat:v1:${roomId}`, JSON.stringify(session))
    return true
  } catch {
    return false
  }
}

export function advanceChatSession(session: ChatSession): ChatSession {
  const line = session.queue[0]
  if (!line) return session
  const existing = session.messages.find(message => message.id === line.id)
  const length = Math.min((existing?.content.length ?? 0) + 1, line.content.length)
  const message = { ...line, content: line.content.slice(0, length) }
  return {
    ...session,
    messages: existing ? session.messages.map(item => item.id === line.id ? message : item) : [...session.messages, message],
    queue: length === line.content.length ? session.queue.slice(1) : session.queue,
  }
}
