import { Avatar } from '@/components/ui'
import type { Character } from '@/types/character'

type CharacterProfileProps = {
  readonly character: Character
  readonly tags: readonly string[]
}

/** 상세 맨 위: 아바타 · 이름 · 한 줄 소개 · 태그. */
export function CharacterProfile({ character, tags }: CharacterProfileProps) {
  return (
    <section className="flex flex-col items-center gap-3 pt-4 pb-6 text-center">
      <Avatar name={character.name} size="lg" />
      <div>
        <h2 className="text-2xl font-bold">{character.name}</h2>
        <p className="mt-1 text-ink-muted">{character.tagline}</p>
      </div>
      {tags.length > 0 && (
        <ul aria-label="태그" className="flex flex-wrap justify-center gap-2">
          {tags.map(tag => (
            <li key={tag} className="rounded-full border border-line px-3 py-1 text-sm text-ink-muted">
              #{tag}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
