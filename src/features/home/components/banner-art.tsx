import { KeyRound } from 'lucide-react'

import { CreditIcon, GiftIcon } from '@/components/ui'
import type { BannerKind } from '@/types/banner'
import type { Character } from '@/types/character'

import { BannerPhotoStrip } from './banner-photo-strip'

type BannerArtProps = {
  readonly kind: BannerKind
  /** 캐릭터 배너면 그 캐릭터. */
  readonly character?: Character
  /** 아직 열리지 않은 캐릭터면 true. 그림을 흐리게 둔다. */
  readonly dimmed: boolean
  /** 배너에 딸린 그림 파일. 있으면 고리에 매달린 것처럼 흔들리게 둔다. */
  readonly imageUrl?: string
}

/** 배너 가운데 그림. 기능 소개(네컷)는 둥근 창 안의 네컷 사진 줄, 캐릭터는 기울인 사진 카드(사진이 없으면 이름 첫 글자), 그림 파일이 딸린 배너는 그 그림, 이벤트는 선물과 양말, 그 밖의 굿즈는 열쇠고리다. */
export function BannerArt({ kind, character, dimmed, imageUrl }: BannerArtProps) {
  if (kind === 'feature') return <BannerPhotoStrip />

  if (character) {
    return (
      <span
        aria-hidden
        className={`flex aspect-[19/24] h-full max-h-48 shrink-0 rotate-3 items-center justify-center overflow-hidden rounded-3xl border border-line bg-surface text-6xl font-bold text-accent-ink ${
          dimmed ? 'opacity-50 grayscale' : ''
        }`}
      >
        {character.imageUrl ? (
          <img src={character.imageUrl} loading="lazy" alt="" className="size-full object-cover object-top" />
        ) : (
          character.name.slice(0, 1)
        )}
      </span>
    )
  }

  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        loading="lazy"
        fetchPriority="low"
        alt=""
        aria-hidden
        className="h-full max-h-52 w-auto shrink-0 origin-top-right animate-sway drop-shadow-lg motion-reduce:animate-none"
      />
    )
  }

  if (kind === 'event') {
    return (
      <span aria-hidden className="relative aspect-[14/11] h-full max-h-44 shrink-0">
        <span className="absolute top-2 left-4 size-2 rounded-full bg-snow/60" />
        <span className="absolute top-12 right-0 size-1.5 rounded-full bg-snow/50" />
        <span className="absolute top-0 right-16 size-1.5 rounded-full bg-snow/40" />
        <GiftIcon className="absolute right-2 bottom-0 size-4/5 -rotate-6" />
        <CreditIcon className="absolute bottom-0 left-1 size-[36%] rotate-12" />
      </span>
    )
  }

  return (
    <span
      aria-hidden
      className="flex size-32 shrink-0 rotate-6 items-center justify-center rounded-3xl border border-accent-ink/30 bg-surface/60"
    >
      <KeyRound className="size-14 text-accent-ink" />
    </span>
  )
}
