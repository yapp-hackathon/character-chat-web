export type PhotoBoothFrame = {
  readonly imageSrc: string
  readonly isPlaceholder: boolean
  readonly layout?: 'overlay' | 'portrait' | 'portrait-left'
}

export type PhotoStrip = {
  readonly id: string
  readonly roomId: string
  readonly characterId: string
  readonly imageUrl: string
  readonly createdAt: number
}
