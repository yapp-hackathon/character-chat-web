import userProfile from '@/assets/user-profile.png'
import { chatRooms } from '@/data/chat-rooms'
import type { User } from '@/types/user'

export const me: User = {
  id: 'me',
  nickname: '게스트',
  imageUrl: userProfile,
  handle: 'guest',
  bio: '별 보는 걸 좋아하는 대학생',
  joinedAt: '2026년 12월',
  credits: 10,
  chatCharacterCount: chatRooms.length,
  messageCount: 1284,
  daysTogether: 12,
}
