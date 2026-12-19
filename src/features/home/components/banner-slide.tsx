import { Flame, Gift, KeyRound } from 'lucide-react'
import { Link } from 'react-router'

import { characterDetailPath } from '@/constants/routes'
import { getCharacter } from '@/data/characters'
import type { Banner, BannerKind } from '@/types/banner'

const kindIcons = { event: Gift, character: Flame, goods: KeyRound } satisfies Record<BannerKind, unknown>

const card = 'flex h-40 items-center gap-4 rounded-3xl bg-raised p-5'

/**
 * 배너의 한 장: 말머리 · 제목 · 설명, 오른쪽에 그림 자리.
 * 캐릭터 배너는 누르면 상세로 간다. 그 밖의 배너는 아직 갈 화면이 없어 누를 수 없다.
 */
export function BannerSlide({ banner }: { readonly banner: Banner }) {
  const Icon = kindIcons[banner.kind]
  const character = banner.characterId ? getCharacter(banner.characterId) : undefined

  const content = (
    <>
      <div className="flex h-full min-w-0 flex-1 flex-col">
        <p className="flex items-center gap-1 text-xs font-semibold text-accent-ink">
          <Icon aria-hidden className="size-3.5" />
          {banner.label}
        </p>
        <p className="mt-2 line-clamp-2 text-lg leading-snug font-bold">{banner.title}</p>
        <p className="mt-auto truncate text-sm text-ink-muted">{banner.description}</p>
      </div>
      {/* 그림 자리. 캐릭터 배너는 사진(없으면 이니셜), 그 밖에는 종류 아이콘을 둔다. */}
      <span
        aria-hidden
        className="flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface text-3xl font-bold text-accent-ink"
      >
        {character?.imageUrl && <img src={character.imageUrl} alt="" className="size-full object-cover" />}
        {character && !character.imageUrl && character.name.slice(0, 1)}
        {!character && <Icon className="size-10" />}
      </span>
    </>
  )

  return (
    <li className="w-full shrink-0 snap-center px-5">
      {character ? (
        <Link
          to={characterDetailPath(character.id)}
          className={`${card} outline-none focus-visible:ring-2 focus-visible:ring-accent-ink focus-visible:ring-inset`}
        >
          {content}
        </Link>
      ) : (
        <div className={card}>{content}</div>
      )}
    </li>
  )
}
