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

/** 배너 오른쪽 그림. 기능 소개(네컷)는 네컷 사진 줄, 캐릭터는 기울인 사진 카드(사진이 없으면 이름 첫 글자), 그림 파일이 딸린 배너는 그 그림, 이벤트는 선물과 양말, 그 밖의 굿즈는 열쇠고리다. */
export function BannerArt({ kind, character, dimmed, imageUrl }: BannerArtProps) {
  if (kind === 'feature') return <BannerPhotoStrip />

  if (character) {
    return (
      <span
        aria-hidden
        className={`flex h-30 w-24 shrink-0 rotate-3 items-center justify-center overflow-hidden rounded-2xl border border-line bg-surface text-4xl font-bold text-accent-ink ${
          dimmed ? 'opacity-50 grayscale' : ''
        }`}
      >
        {character.imageUrl ? (
          <img src={character.imageUrl} alt="" className="size-full object-cover object-top" />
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
        alt=""
        aria-hidden
        className="h-36 w-auto shrink-0 origin-top-right animate-sway drop-shadow-lg motion-reduce:animate-none"
      />
    )
  }

  if (kind === 'event') {
    return (
      <span aria-hidden className="relative h-full w-28 shrink-0">
        <span className="absolute top-1 left-3 size-1.5 rounded-full bg-on-accent/60" />
        <span className="absolute top-7 right-1 size-1 rounded-full bg-on-accent/50" />
        <span className="absolute top-0 right-9 size-1 rounded-full bg-on-accent/40" />
        <GiftIcon className="absolute right-0 bottom-0 size-24 -rotate-6" />
        <CreditIcon className="absolute bottom-0 -left-2 size-11 rotate-12" />
      </span>
    )
  }

  return (
    <span
      aria-hidden
      className="flex size-24 shrink-0 rotate-6 items-center justify-center rounded-3xl border border-accent-ink/30 bg-surface/60"
    >
      <KeyRound className="size-11 text-accent-ink" />
    </span>
  )
}
