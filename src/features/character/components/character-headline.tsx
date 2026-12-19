import { MessageCircle } from 'lucide-react'

import type { Character } from '@/types/character'

import { formatCount } from '../character-detail-data'

type CharacterHeadlineProps = {
  readonly character: Character
  readonly tags: readonly string[]
  readonly chatCount?: number
}

/** 사진 아래쪽에 겹쳐 올라오는 이름 · 한 줄 소개 · 대화 수 · 태그. */
export function CharacterHeadline({ character, tags, chatCount }: CharacterHeadlineProps) {
  return (
    <section className="relative -mt-14 pb-6">
      <h2 className="text-3xl font-bold">{character.name}</h2>
      <p className="mt-2 text-ink-muted">{character.tagline}</p>
      {chatCount !== undefined && (
        <p className="mt-3 flex items-center gap-1.5 text-sm text-ink-muted">
          <MessageCircle aria-hidden className="size-4" />
          대화 <span className="font-semibold text-ink tabular-nums">{formatCount(chatCount)}</span>
        </p>
      )}
      {tags.length > 0 && (
        <ul aria-label="태그" className="mt-4 flex flex-wrap gap-2">
          {tags.map(tag => (
            <li key={tag} className="rounded-full bg-raised px-3 py-1 text-sm text-ink-muted">
              #{tag}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
