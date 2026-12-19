import type { ChatRoom } from '@/types/chat'

import { isCharacterOpen } from './character-availability'

const allRooms: readonly ChatRoom[] = [
  { id: 'room-1', characterId: 'luna', lastMessage: '코코아 식기 전에 한 모금 더 마셔요. 우리, 조금만 더 같이 봐요.', updatedAt: '오후 9:12', unreadCount: 0 },
  { id: 'room-2', characterId: 'momo', lastMessage: '그래서 그다음엔 어떻게 됐냐면…', updatedAt: '오후 6:40', unreadCount: 0 },
  { id: 'room-3', characterId: 'kai', lastMessage: '늘 마시던 걸로 준비해 둘게요.', updatedAt: '어제', unreadCount: 0 },
]

/** 지금은 루나만 공개한다. 카드 표시와 채팅방 직접 진입 모두 공개된 방을 기준으로 한다. */
export const chatRooms: readonly ChatRoom[] = allRooms.filter(room => isCharacterOpen(room.characterId))

export function getChatRoomForCharacter(characterId: string) {
  return chatRooms.find(room => room.characterId === characterId)
}
