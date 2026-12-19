import { Link } from 'react-router'

import { Avatar } from '@/components/ui'
import { getCharacter } from '@/data/characters'
import type { ChatRoom } from '@/types/chat'

import { getChatScenario } from '@/features/chat/chat-room-data'
import { readChatSession } from '@/features/chat/chat-session'

export function ChatRoomRow({ room }: { readonly room: ChatRoom }) {
  const character = getCharacter(room.characterId)
  if (!character) return null
  const scenario = getChatScenario(room.id)
  const session = scenario && readChatSession(room, scenario)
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
        <p className="truncate text-sm text-ink-muted">{latest ? latest.content : room.lastMessage}</p>
      </div>
      <div className="flex shrink-0 flex-col items-end gap-1">
        <span className="text-xs text-ink-muted">{time}</span>
        {room.unreadCount > 0 && (
          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1.5 text-[11px] font-semibold text-on-accent">
            <span className="sr-only">안 읽은 메시지 </span>
            {room.unreadCount}
          </span>
        )}
      </div>
      </Link>
    </li>
  )
}

