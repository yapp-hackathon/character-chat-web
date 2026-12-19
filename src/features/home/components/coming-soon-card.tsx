import type { Character } from '@/types/character'

import { getCardReaction } from '../card-reaction-data'
import { getCardTags } from '../home-data'

/**
 * 아직 열리지 않은 캐릭터의 카드. 누를 수 없다.
 * 빈 자리처럼 보이지 않게 이름 · 태그 · 소개는 그대로 두고, 사진은 흐리게 낮춘 위에 "COMING SOON" 과
 * 그 캐릭터의 한마디를 미리 보여 준다. 열리면(data/character-availability.ts) CharacterCard 로 바뀐다.
 */
export function ComingSoonCard({ character }: { readonly character: Character }) {
  const reaction = getCardReaction(character.id)
  const tags = getCardTags(character.id)

  return (
    <li className="flex flex-col gap-3">
      <div className="relative aspect-4/5 overflow-hidden rounded-2xl bg-raised">
        {character.imageUrl ? (
          <img src={character.imageUrl} alt="" className="size-full object-cover opacity-40 grayscale" />
        ) : (
          <span aria-hidden className="flex size-full items-center justify-center text-5xl font-bold text-accent-ink opacity-25">
            {character.name.slice(0, 1)}
          </span>
        )}
        <p className="absolute top-2 left-2 flex items-center gap-1.5 rounded-full bg-surface/90 px-2.5 py-1 text-[10px] font-bold tracking-widest text-accent-ink">
          <span aria-hidden className="size-1.5 animate-pulse rounded-full bg-accent-ink motion-reduce:animate-none" />
          COMING SOON
        </p>
        <p className="absolute inset-x-2 bottom-2 rounded-xl bg-surface/90 px-3 py-2 text-xs font-medium text-ink-muted">
          {reaction.line}
        </p>
      </div>
      <div className="px-1">
        <p className="font-semibold">{character.name}</p>
        {tags.length > 0 && (
          <p className="mt-1.5 flex gap-1 overflow-hidden">
            {tags.map(tag => (
              <span key={tag} className="shrink-0 rounded-md bg-raised px-1.5 py-0.5 text-xs text-ink-muted">
                {tag}
              </span>
            ))}
          </p>
        )}
        <p className="mt-1.5 line-clamp-2 text-sm text-ink-muted">{character.tagline}</p>
      </div>
    </li>
  )
}
