import { CreditBadge } from '@/components/navigation/credit-badge'
import { Screen } from '@/components/ui'
import { isCharacterOpen } from '@/data/character-availability'
import { chatRooms } from '@/data/chat-rooms'

import { ChatRoomRow } from './components/chat-room-row'

export function ChatListScreen() {
  return (
    <Screen title="채팅" action={<CreditBadge />}>
      <ul className="divide-y divide-line">
        {/* 아직 열리지 않은(COMING SOON) 캐릭터의 방은 목록에 내놓지 않는다 */}
        {chatRooms.filter(room => isCharacterOpen(room.characterId)).map(room => (
          <ChatRoomRow key={room.id} room={room} />
        ))}
      </ul>
    </Screen>
  )
}
