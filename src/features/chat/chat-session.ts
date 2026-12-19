import { me } from '@/data/me'
import { normalizeCharacterExpression } from '@/data/character-expressions'
import type { ChatMessage, ChatRoom, ChatScenario, ChatSession } from '@/types/chat'

export function personalizeChatText(content: string): string {
  return content.replaceAll('{{user}}', me.nickname)
}

function chatStorageKey(roomId: string, version?: string) {
  return `character-chat:v1:${roomId}${version ? `:${version}` : ''}`
}

export function createChatSession(room: ChatRoom, scenario: ChatScenario): ChatSession {
  return {
    messages: [
      { id: 'opening', role: 'narration', content: personalizeChatText(scenario.opening) },
      { id: 'greeting', role: 'character', content: personalizeChatText(scenario.greeting ?? room.lastMessage), expression: scenario.greetingExpression ?? 'smile' },
      ...(scenario.prefilled ? scenario.replies.flatMap((reply, turn): ChatMessage[] => [
        { id: `user-${turn}`, role: 'user', content: personalizeChatText(scenario.suggestedReplies?.[turn] ?? '') },
        ...reply.map((line, index) => ({ ...line, id: `reply-${turn}-${index}`, content: personalizeChatText(line.content) })),
      ]) : []),
    ],
    turn: scenario.prefilled ? scenario.replies.length : 0,
    queue: [],
  }
}

function isMessage(value: unknown): value is ChatMessage {
  if (!value || typeof value !== 'object') return false
  const item = value as Record<string, unknown>
  return typeof item.id === 'string' && typeof item.content === 'string'
    && ['character', 'narration', 'user'].includes(String(item.role))
    && (item.expression === undefined || normalizeCharacterExpression(item.expression) !== undefined)
}

export function isLiveMessage(message: ChatMessage) {
  return message.id.startsWith('live-')
}

function applyScenarioExpression(message: ChatMessage, scenario: ChatScenario): ChatMessage {
  if (message.role !== 'character') return message
  const match = /^reply-(\d+)-(\d+)$/.exec(message.id)
  const expression = message.id === 'greeting' ? scenario.greetingExpression : match ? scenario.replies[Number(match[1])]?.[Number(match[2])]?.expression : undefined
  return { ...message, expression: expression ?? normalizeCharacterExpression(message.expression) ?? 'smile' }
}

export function readChatSession(room: ChatRoom, scenario: ChatScenario): ChatSession {
  try {
    const stored = JSON.parse(localStorage.getItem(chatStorageKey(room.id, scenario.storageVersion)) ?? 'null')
    if (stored && Number.isInteger(stored.turn) && stored.turn >= 0 && stored.turn <= scenario.replies.length
      && Array.isArray(stored.messages) && (scenario.prefilled || stored.messages.length >= 2) && stored.messages.every(isMessage)
      && (stored.pendingText === undefined || typeof stored.pendingText === 'string')
      && (stored.strikeCount === undefined || Number.isSafeInteger(stored.strikeCount) && stored.strikeCount >= 0)
      && (stored.affinity === undefined || Number.isInteger(stored.affinity) && stored.affinity >= 0 && stored.affinity <= 100)
      && (stored.updatedAt === undefined || Number.isSafeInteger(stored.updatedAt))
      && Array.isArray(stored.queue) && stored.queue.every(isMessage)) {
      if (scenario.prefilled) {
        // 이전 버전이 인사말만 저장했더라도 대본을 온전히 복원하고 실제 대화만 뒤에 붙인다.
        const preset = createChatSession(room, scenario)
        return { ...stored, ...preset, messages: [...preset.messages, ...stored.messages.filter(isLiveMessage)] }
      }
      return {
        ...stored,
        messages: stored.messages.map((message: ChatMessage) => applyScenarioExpression(message, scenario)),
        queue: stored.queue.map((message: ChatMessage) => applyScenarioExpression(message, scenario)),
      }
    }
  } catch { /* 저장소가 없거나 데이터가 손상되면 첫 장면으로 시작한다. */ }
  return createChatSession(room, scenario)
}

export function saveChatSession(roomId: string, session: ChatSession, scenario: ChatScenario): boolean {
  try {
    const stored = scenario.prefilled ? { ...session, messages: session.messages.filter(isLiveMessage) } : session
    localStorage.setItem(chatStorageKey(roomId, scenario.storageVersion), JSON.stringify(stored))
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
