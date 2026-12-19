import { Link } from 'react-router'

import { characterDetailPath } from '@/constants/routes'
import type { Character } from '@/types/character'

import { getCardReaction } from '../card-reaction-data'
import { getCardTags } from '../home-data'

/**
 * 사진이 중심인 캐릭터 카드. 누르면 상세로 간다. 사진 아래에 이름 · 장르 태그 · 한 줄 소개를 둔다.
 * 마우스를 올리거나 누르면(engaged) 사진이 캐릭터 성격에 맞게 움직이고, 아래에서 한마디가 떠오른다.
 * 사진(imageUrl)이 아직 없는 캐릭터는 같은 자리에 이니셜을 둔다.
 */
export function CharacterCard({ character }: { readonly character: Character }) {
  const reaction = getCardReaction(character.id)
  const tags = getCardTags(character.id)
  const photo = `size-full transition-transform motion-reduce:transition-none ${reaction.motion}`

  return (
    <li>
      <Link to={characterDetailPath(character.id)} className="group flex h-full flex-col gap-3 outline-none">
        <div className="relative aspect-4/5 overflow-hidden rounded-2xl bg-raised ring-accent-ink group-focus-visible:ring-2">
          {character.imageUrl ? (
            <img src={character.imageUrl} alt="" className={`object-cover ${photo}`} />
          ) : (
            <span aria-hidden className={`flex items-center justify-center text-5xl font-bold text-accent-ink ${photo}`}>
              {character.name.slice(0, 1)}
            </span>
          )}
          <p
            aria-hidden
            className="absolute inset-x-2 bottom-2 translate-y-2 rounded-xl bg-surface/90 px-3 py-2 text-xs font-medium opacity-0 transition duration-300 motion-reduce:transition-none engaged:translate-y-0 engaged:opacity-100"
          >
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
      </Link>
    </li>
  )
}
