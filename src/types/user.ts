export type User = {
  readonly id: string
  readonly nickname: string
  readonly imageUrl?: string
  readonly handle: string
  readonly bio: string
  readonly joinedAt: string
  readonly credits: number
  readonly chatCharacterCount: number
  readonly messageCount: number
  readonly daysTogether: number
}
