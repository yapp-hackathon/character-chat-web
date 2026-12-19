import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router'

import { characterDetailPath } from '@/constants/routes'
import { isCharacterOpen } from '@/data/character-availability'
import { getCharacter } from '@/data/characters'
import type { Banner, BannerKind } from '@/types/banner'

import { BannerArt } from './banner-art'
import { BannerHoliday } from './banner-holiday'
import { BannerNightSky } from './banner-night-sky'

/** 종류마다 카드 왼쪽 위에서 번지는 색. 토큰 색만 쓰고, 오른쪽 아래로 갈수록 올라온 면(raised)으로 풀린다. */
const tones = {
  event: 'from-accent/70',
  character: 'from-accent-ink/20',
  goods: 'from-accent/40',
  feature: 'from-accent/60',
} satisfies Record<BannerKind, string>

const card = 'relative isolate flex h-94.5 flex-col overflow-hidden rounded-3xl p-5'
const tinted = 'bg-raised bg-linear-to-br to-raised to-65%'

/** 바탕을 통째로 꾸미는 배너: 바탕색과, 글자 뒤에 까는 그림. */
const themes = {
  night: { bg: 'bg-night', Backdrop: BannerNightSky },
  holiday: { bg: 'bg-pine', Backdrop: BannerHoliday },
}

/**
 * 배너 한 장은 높이 378px로, 카드 아래쪽에 제목과 설명을 둔다.
 * 갈 곳(to)이 적힌 배너는 그곳으로, 열려 있는 캐릭터의 배너는 상세로 가고 아래에 안내(cta)가 붙는다.
 * 그 밖의 배너(오픈 예정 캐릭터 · 갈 화면이 없는 소식)는 누를 수 없고, 오픈 예정 캐릭터는 색 없이 흐리게 둔다.
 * coverUrl이 있으면 카드 전체에 그림을 깔고, 없으면 기존 테마와 가운데 그림을 쓴다.
 */
export function BannerSlide({ banner, first }: { readonly banner: Banner; readonly first: boolean }) {
  const character = banner.characterId ? getCharacter(banner.characterId) : undefined
  const closed = !!character && !isCharacterOpen(character.id)
  const to = banner.to ?? (character && !closed ? characterDetailPath(character.id) : undefined)
  const cover = banner.coverUrl
  const theme = banner.theme && themes[banner.theme]
  const background = theme ? theme.bg : `${tinted} ${closed ? 'from-raised' : tones[banner.kind]}`
  const className = `${card} ${cover ? 'justify-end bg-raised' : background}`

  const content = (
    <>
      {cover ? (
        <>
          <img
            src={cover}
            alt=""
            loading={first ? 'eager' : 'lazy'}
            fetchPriority={first ? 'high' : 'low'}
            className="absolute inset-0 -z-10 size-full object-cover"
          />
          <span aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-canvas/90 via-canvas/55 via-40% to-transparent to-70%" />
        </>
      ) : (
        <>
          {theme && <theme.Backdrop />}
          <div className="flex min-h-0 flex-1 items-center justify-center pb-3">
            <BannerArt kind={banner.kind} character={character} dimmed={closed} imageUrl={banner.imageUrl} />
          </div>
        </>
      )}
      <div className="shrink-0">
        <p className="line-clamp-2 text-2xl leading-snug font-bold">{banner.title}</p>
        <p className="mt-0.5 truncate text-[15px] text-ink-muted">{banner.description}</p>
        {to && banner.cta && (
          <p className="mt-3 flex items-center gap-0.5 text-[15px] font-bold text-accent-ink">
            {banner.cta}
            <ChevronRight aria-hidden className="size-4" />
          </p>
        )}
      </div>
    </>
  )

  return (
    <li className="w-full shrink-0 snap-center px-5">
      {to ? (
        <Link to={to} className={`${className} outline-none focus-visible:ring-2 focus-visible:ring-accent-ink focus-visible:ring-inset`}>
          {content}
        </Link>
      ) : (
        <div className={className}>{content}</div>
      )}
    </li>
  )
}
