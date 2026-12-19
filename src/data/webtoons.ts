import type { Webtoon } from '@/types/webtoon'

const storagePrefix = 'character-webtoon:v1:'
const generationDuration = 1800

export function createWebtoon(input: Pick<Webtoon, 'roomId' | 'characterId' | 'title' | 'messages'>): Webtoon {
  const createdAt = Date.now()
  const webtoon: Webtoon = {
    ...input,
    id: crypto.randomUUID(),
    createdAt,
    readyAt: createdAt + generationDuration,
    messages: input.messages.map(message => ({ ...message })),
  }
  localStorage.setItem(`${storagePrefix}${webtoon.id}`, JSON.stringify(webtoon))
  return webtoon
}

export function getWebtoon(id: string): Webtoon | undefined {
  try {
    const value = JSON.parse(localStorage.getItem(`${storagePrefix}${id}`) ?? 'null')
    if (!value || value.id !== id || typeof value.roomId !== 'string' || typeof value.characterId !== 'string'
      || typeof value.title !== 'string' || !Number.isFinite(value.createdAt) || !Number.isFinite(value.readyAt)
      || !Array.isArray(value.messages) || !value.messages.length) return undefined
    const valid = value.messages.every((message: unknown) => {
      if (!message || typeof message !== 'object') return false
      const item = message as Record<string, unknown>
      return typeof item.id === 'string' && typeof item.content === 'string'
        && ['narration', 'character', 'user'].includes(String(item.role))
        && (item.expression === undefined || ['calm', 'happy', 'surprised'].includes(String(item.expression)))
    })
    return valid ? value : undefined
  } catch {
    return undefined
  }
}
