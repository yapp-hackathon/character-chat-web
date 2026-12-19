import type { ChatRoom } from '@/types/chat'

export const chatRooms: readonly ChatRoom[] = [
  { id: 'room-1', characterId: 'luna', lastMessage: '왔어요? 문은 살살 닫아주세요… 아, 이미 닫았구나.', updatedAt: '오후 9:12', unreadCount: 2 },
  { id: 'room-2', characterId: 'momo', lastMessage: '그래서 그다음엔 어떻게 됐냐면…', updatedAt: '오후 6:40', unreadCount: 0 },
  { id: 'room-3', characterId: 'kai', lastMessage: '늘 마시던 걸로 준비해 둘게요.', updatedAt: '어제', unreadCount: 0 },
]
