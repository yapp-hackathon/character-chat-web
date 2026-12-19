import { Link } from 'react-router'

import { Avatar } from '@/components/ui'
import { getCharacter } from '@/data/characters'
import { useRoomState } from '@/stores/chat-inbox'
import type { ChatRoom } from '@/types/chat'

import { getChatScenario } from '@/features/chat/chat-room-data'
import { readChatSession } from '@/features/chat/chat-session'

export function ChatRoomRow({ room }: { readonly room: ChatRoom }) {
  const state = useRoomState(room.id)
  const character = getCharacter(room.characterId)
  if (!character) return null
  const scenario = getChatScenario(room.id)
  const session = state.session ?? (scenario && readChatSession(room, scenario))
  const latest = session?.updatedAt && session.messages.at(-1)
  const time = session?.updatedAt
    ? new Date(session.updatedAt).toLocaleTimeString('ko-KR', { hour: 'numeric', minute: '2-digit' })
    : room.updatedAt

  return (
    <li>
      <Link to={`/chat/${room.id}`} className="flex items-center gap-3 rounded-xl py-3 focus-visible:outline-2 focus-visible:outline-accent-ink">
        <Avatar name={character.name} imageUrl={character.imageUrl} />
        <div className="min-w-0 flex-1">
          <p className="font-semibold">{character.name}</p>
          <p className={`truncate text-sm ${state.unreadId ? 'font-medium text-ink' : 'text-ink-muted'}`}>{latest ? latest.content : room.lastMessage}</p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-2">
          <span className="text-xs text-ink-muted">{time}</span>
          {state.unreadId && (
            <span className="size-2.5 rounded-full bg-accent">
              <span className="sr-only">읽지 않은 메시지 있음</span>
            </span>
          )}
        </div>
      </Link>
    </li>
  )
}

