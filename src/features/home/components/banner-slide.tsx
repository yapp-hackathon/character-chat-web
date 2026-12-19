import { ChevronRight, Flame, Gift, KeyRound } from 'lucide-react'
import { Link } from 'react-router'

import { ComingSoon } from '@/components/ui'
import { characterDetailPath } from '@/constants/routes'
import { getCharacter } from '@/data/characters'
import { getChatRoomForCharacter } from '@/data/chat-rooms'
import type { Banner, BannerKind } from '@/types/banner'

const kindIcons = { event: Gift, character: Flame, goods: KeyRound } satisfies Record<BannerKind, unknown>

const card = 'relative flex aspect-[12/5] min-h-36 w-full overflow-hidden rounded-3xl bg-raised'

/** 캐릭터 배너만 상세로 연결하고 이벤트와 굿즈는 소식으로 보여 준다. */
export function BannerSlide({ banner }: { readonly banner: Banner }) {
  const Icon = kindIcons[banner.kind]
  const character = banner.characterId ? getCharacter(banner.characterId) : undefined

  const content = (
    <>
      <img src={banner.imageUrl} alt="" className="absolute inset-0 size-full object-cover" />
      <div className="relative flex w-full flex-col items-start justify-center bg-linear-to-r from-canvas/20 via-canvas/55 via-45% to-transparent to-65% px-5 py-4">
        {character && !getChatRoomForCharacter(character.id) ? (
          <ComingSoon className="text-[11px] text-snow" />
        ) : (
          <p className="flex items-center gap-1.5 text-xs font-semibold">
            <Icon aria-hidden className="size-3.5" />
            {banner.label}
          </p>
        )}
        <p className="my-2 text-[clamp(1.125rem,5.6vw,1.5rem)] leading-tight font-bold tracking-tight whitespace-pre-line">
          {banner.title}
        </p>
        <p className="flex items-center gap-0.5 text-xs font-medium text-ink/90">
          {character ? `${character.name} · ${banner.description}` : banner.description}
          {character && <ChevronRight aria-hidden className="size-3.5" />}
        </p>
      </div>
    </>
  )

  return (
    <li className="w-full shrink-0 snap-center px-5">
      {character ? (
        <Link
          to={characterDetailPath(character.id)}
          className={`${card} focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent-ink`}
        >
          {content}
        </Link>
      ) : (
        <div className={card}>{content}</div>
      )}
    </li>
  )
}
