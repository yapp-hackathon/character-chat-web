import { useCallback, useState } from 'react'
import { Navigate, useParams } from 'react-router'

import { chatRooms } from '@/data/chat-rooms'
import { getCharacter } from '@/data/characters'

import { getChatScenario } from './chat-room-data'
import { readChatSession } from './chat-session'
import { ChatConversation } from './components/chat-conversation'
import { SceneIntro } from './components/scene-intro'

export function ChatRoomScreen() {
  const { roomId } = useParams()
  const room = chatRooms.find(item => item.id === roomId)
  const character = room && getCharacter(room.characterId)
  const scenario = room && getChatScenario(room.id)
  // 아직 한 마디도 주고받지 않은 방(turn 0)에 들어올 때만 첫 장면 타이틀 카드를 보여 준다. 이어서 하는 대화는 바로 연다.
  const [introOpen, setIntroOpen] = useState(() => !!room && !!scenario && readChatSession(room, scenario).turn === 0)
  const closeIntro = useCallback(() => setIntroOpen(false), [])

  if (!room || !character || !scenario) return <Navigate to="/chat" replace />

  return (
    <>
      <ChatConversation key={room.id} room={room} character={character} scenario={scenario} />
      {introOpen && <SceneIntro character={character} scenario={scenario} onDone={closeIntro} />}
    </>
  )
}
