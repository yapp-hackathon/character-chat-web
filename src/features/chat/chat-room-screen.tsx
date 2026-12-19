import { Navigate, useParams } from 'react-router'

import { chatRooms } from '@/data/chat-rooms'
import { getCharacter } from '@/data/characters'

import { getChatScenario } from './chat-room-data'
import { ChatConversation } from './components/chat-conversation'

export function ChatRoomScreen() {
  const { roomId } = useParams()
  const room = chatRooms.find(item => item.id === roomId)
  const character = room && getCharacter(room.characterId)
  const scenario = room && getChatScenario(room.id)

  if (!room || !character || !scenario) return <Navigate to="/chat" replace />

  return <ChatConversation key={room.id} room={room} character={character} scenario={scenario} />
}
