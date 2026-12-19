export type ChatRoom = {
  readonly id: string
  readonly characterId: string
  readonly lastMessage: string
  readonly updatedAt: string
  readonly unreadCount: number
}

export type ChatMessage = {
  readonly id: string
  readonly role: 'character' | 'narration' | 'user'
  readonly content: string
  readonly expression?: CharacterExpression
}

export type CharacterExpression = 'smile' | 'wink' | 'beaming' | 'surprised' | 'pout'

export type ChatSceneLine = {
  readonly role: 'character' | 'narration'
  readonly content: string
  readonly expression?: CharacterExpression
}

export type ChatScenario = {
  readonly roomId: string
  readonly opening: string
  readonly worldTitle: string
  readonly worldDescription: string
  readonly playerRole: string
  readonly replies: readonly (readonly ChatSceneLine[])[]
  readonly greeting?: string
  readonly greetingExpression?: CharacterExpression
  readonly suggestedReplies?: readonly string[]
  readonly storageVersion?: string
  readonly prefilled?: boolean
}

export type ChatSession = {
  readonly messages: readonly ChatMessage[]
  readonly turn: number
  readonly queue: readonly ChatMessage[]
  readonly pendingText?: string
  readonly strikeCount?: number
  readonly affinity?: number
  readonly updatedAt?: number
}
