import { Link } from 'react-router'

import { characterDetailPath, chatRoomPath } from '@/constants/routes'
import { getCharacter } from '@/data/characters'
import { getChatRoomForCharacter } from '@/data/chat-rooms'

import { favoriteCharacterId } from '../favorite-data'
import { SectionHeading } from './section-heading'

/** 최애: 한 명이라 목록이 아니라 카드 하나로 놓는다. 버튼은 하던 대화로(대화방이 없으면 소개로) 간다. */
export function FavoriteCharacter() {
  const character = getCharacter(favoriteCharacterId)
  if (!character) return null
  const room = getChatRoomForCharacter(character.id)

  return (
    <section className="py-6">
      <SectionHeading title="최애" />
      <div className="rounded-2xl bg-raised p-5">
        <div className="flex items-center gap-4">
          {character.imageUrl ? (
            <img src={character.imageUrl} alt="" className="size-16 shrink-0 rounded-full object-cover" />
          ) : (
            <span aria-hidden className="flex size-16 shrink-0 items-center justify-center rounded-full bg-surface text-2xl font-bold text-accent-ink">
              {character.name.slice(0, 1)}
            </span>
          )}
          <div className="min-w-0">
            <p className="text-xl font-bold">{character.name}</p>
            <p className="truncate text-sm text-ink-muted">{character.tagline}</p>
          </div>
        </div>
        <Link
          to={room ? chatRoomPath(room.id) : characterDetailPath(character.id)}
          className="mt-4 flex h-13 items-center justify-center rounded-xl bg-accent font-bold text-on-accent outline-none focus-visible:ring-2 focus-visible:ring-ink active:opacity-80"
        >
          {room ? '대화 이어가기' : '대화 시작하기'}
        </Link>
      </div>
    </section>
  )
}
