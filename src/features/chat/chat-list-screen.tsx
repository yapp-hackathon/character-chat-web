import { Screen } from '@/components/ui'
import { chatRooms } from '@/data/chat-rooms'

import { ChatRoomRow } from './components/chat-room-row'

export function ChatListScreen() {
  return (
    <Screen title="채팅">
      <ul className="divide-y divide-line">
        {chatRooms.map(room => (
          <ChatRoomRow key={room.id} room={room} />
        ))}
      </ul>
    </Screen>
  )
}
