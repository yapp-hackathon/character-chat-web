import { memo } from 'react'
import { Link } from 'react-router'

import { ComingSoon } from '@/components/ui'
import { characterDetailPath } from '@/constants/routes'
import { getChatRoomForCharacter } from '@/data/chat-rooms'
import type { Character } from '@/types/character'

import { getCardReaction } from '../card-reaction-data'
import { getCardTags } from '../home-data'

/** 이름과 대사는 항상 보이고, 카드에 마우스를 올리거나 누르면 사진만 움직인다. */
export const CharacterCard = memo(function CharacterCard({ character, firstRow }: { readonly character: Character; readonly firstRow: boolean }) {
  const reaction = getCardReaction(character.id)
  const tags = getCardTags(character.id)
  const photo = `size-full transition-transform motion-reduce:transition-none ${reaction.motion}`

  return (
    <li>
      <Link to={characterDetailPath(character.id)} className="group flex h-full flex-col gap-2 outline-none">
        <div className="relative aspect-4/5 overflow-hidden rounded-2xl bg-raised ring-accent-ink group-focus-visible:ring-2">
          {character.imageUrl ? (
            <img src={character.imageUrl} loading={firstRow ? 'eager' : 'lazy'} decoding="async" alt="" className={`object-cover ${photo}`} />
          ) : (
            <span aria-hidden className={`flex items-center justify-center pb-10 text-5xl font-bold text-accent-ink ${photo}`}>
              {character.name.slice(0, 1)}
            </span>
          )}
          <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-canvas/95 via-canvas/70 to-transparent px-3 pt-12 pb-3">
            <h2 className="text-lg leading-6 font-bold tracking-tight">{character.name}</h2>
            <p className="mt-0.5 text-[13px] leading-5 font-medium text-balance">“{reaction.line}”</p>
          </div>
          {!getChatRoomForCharacter(character.id) && (
            // 사진 위 딱지라 키 컬러로 칠하지 않는다. 진한 초록 바탕 · 흰 글자 · 밝은 초록 로고
            <ComingSoon className="absolute top-0 left-0 h-6 rounded-br-lg bg-festive-pine pr-2 pl-2.5 text-[10px] tracking-tight text-snow [&>svg]:text-festive-leaf" />
          )}
        </div>
        <div className="px-1">
          {tags.length > 0 && (
            <p className="flex gap-1 overflow-hidden">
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
})
