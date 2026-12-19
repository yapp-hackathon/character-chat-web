import { Avatar } from '@/components/ui'
import { getCharacter } from '@/data/characters'
import type { ChatRoom } from '@/types/chat'

export function ChatRoomRow({ room }: { readonly room: ChatRoom }) {
  const character = getCharacter(room.characterId)
  if (!character) return null

  return (
    <li className="flex items-center gap-3 py-3">
      <Avatar name={character.name} />
      <div className="min-w-0 flex-1">
        <p className="font-semibold">{character.name}</p>
        <p className="truncate text-sm text-neutral-500">{room.lastMessage}</p>
      </div>
      <div className="flex shrink-0 flex-col items-end gap-1">
        <span className="text-xs text-neutral-400">{room.updatedAt}</span>
        {room.unreadCount > 0 && (
          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-neutral-900 px-1.5 text-[11px] font-semibold text-white">
            <span className="sr-only">안 읽은 메시지 </span>
            {room.unreadCount}
          </span>
        )}
      </div>
    </li>
  )
}
