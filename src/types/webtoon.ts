import type { ChatMessage } from '@/types/chat'

export type Webtoon = {
  readonly id: string
  readonly roomId: string
  readonly characterId: string
  readonly title: string
  readonly createdAt: number
  readonly readyAt: number
  readonly messages: readonly ChatMessage[]
}
