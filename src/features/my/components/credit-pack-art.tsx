import type { ComponentType } from 'react'

import { CreditIcon } from '@/components/ui'

type IconProps = { readonly className?: string }

const bow = 'M12 7c-1.5-3.5-5.5-3-4.6-.6.5 1.3 2.9 1.1 4.6.6Zm0 0c1.5-3.5 5.5-3 4.6-.6-.5 1.3-2.9 1.1-4.6.6Z'

/** 초록 상자에 빨간 리본을 맨 선물(직접 그린 것). */
export function GiftIcon({ className = 'size-5' }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className}>
      <path d={bow} className="fill-festive" />
      <rect x="4.5" y="10" width="15" height="11.5" rx="1.5" className="fill-festive-pine" />
      <rect x="3" y="6.8" width="18" height="4.4" rx="1.3" className="fill-festive-leaf" />
      <rect x="10.5" y="6.8" width="3" height="14.7" className="fill-festive" />
    </svg>
  )
}

const bowTails = 'M18 12 9.5 26l4.2-1.4L16 28.5 21.5 13Z M22 12l8.5 14-4.2-1.4L24 28.5 18.5 13Z'

/** 고리 · 꼬리 · 매듭을 갖춘 리본. 선물 배너의 띠가 만나는 자리에 얹는다(매듭은 가로 50% · 세로 40% 지점). */
export function GiftBow({ className }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 40 30" className={className}>
      <path d={bowTails} className="fill-festive" />
      <path d={bowTails} className="fill-canvas/22" />
      <path
        d="M20 12C14.5 1.5 3 2.5 4.6 9.6 5.8 15 14 14.2 20 12Zm0 0C25.5 1.5 37 2.5 35.4 9.6 34.2 15 26 14.2 20 12Z"
        className="fill-festive"
      />
      <rect x="16.8" y="8.8" width="6.4" height="6.4" rx="2.2" className="fill-festive" />
      <rect x="16.8" y="8.8" width="6.4" height="6.4" rx="2.2" className="fill-canvas/22" />
    </svg>
  )
}

/** 빨간 상자에 흰 리본을 맨 선물. */
function RedGiftIcon({ className = 'size-5' }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className}>
      <path d={bow} className="fill-snow" />
      <rect x="4.5" y="10" width="15" height="11.5" rx="1.5" className="fill-festive" />
      <rect x="4.5" y="10" width="15" height="11.5" rx="1.5" className="fill-canvas/20" />
      <rect x="3" y="6.8" width="18" height="4.4" rx="1.3" className="fill-festive" />
      <rect x="10.5" y="6.8" width="3" height="14.7" className="fill-snow" />
    </svg>
  )
}

/** 세 단으로 쌓고 방울을 단 트리. */
function TreeIcon({ className = 'size-5' }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" strokeWidth="1.4" strokeLinejoin="round" className={className}>
      <rect x="10.4" y="19" width="3.2" height="3.6" rx=".7" className="fill-ink-muted" />
      <path d="M12 9.5 19.5 19.5h-15Z" className="fill-festive-pine stroke-festive-pine" />
      <path d="M12 6 17.6 14.2H6.4Z" className="fill-festive-leaf stroke-festive-leaf" />
      <path d="M12 3.4 15.6 9H8.4Z" className="fill-festive-leaf stroke-festive-leaf" />
      <path d="M8.4 9h7.2l.9 1.3H7.5Z" className="fill-canvas/15" />
      <circle cx="12" cy="2.6" r="1.5" className="fill-snow" />
      <circle cx="10.2" cy="12" r="1.1" className="fill-festive" />
      <circle cx="14.6" cy="16.8" r="1.1" className="fill-festive" />
      <circle cx="8.6" cy="17.4" r="1.1" className="fill-snow" />
      <circle cx="13.6" cy="7.4" r=".9" className="fill-snow" />
    </svg>
  )
}

// 세 번째 값 false 는 둘레를 따 내지 않는 조각이다. 트리 위에 얹는 양말은 따 내면 트리가 파인 것처럼 보인다.
type Piece = readonly [ComponentType<IconProps>, string, outlined?: false]

// 상품이 커질수록 그림이 쌓인다. 80×42 상자 안에서 바닥을 맞춰 옆으로 조금씩 겹치고(뒤에 적은 것이 앞에 온다), 몇 개는 살짝 기울인다.
const tiers: readonly (readonly Piece[])[] = [
  [[CreditIcon, 'left-0 size-9']],
  [
    [CreditIcon, 'left-5 size-8 rotate-12'],
    [CreditIcon, 'left-0 size-9 -rotate-6'],
  ],
  [
    [CreditIcon, 'left-0 size-9 -rotate-8'],
    [GiftIcon, 'left-6 size-7.5'],
  ],
  [
    [RedGiftIcon, 'left-11 size-6.5 rotate-8'],
    [CreditIcon, 'left-0 size-9 -rotate-8'],
    [GiftIcon, 'left-5.5 size-7.5'],
  ],
  [
    [TreeIcon, 'left-0 size-10.5'],
    [CreditIcon, 'left-6 size-8 -rotate-8', false],
    [GiftIcon, 'left-10 size-7'],
  ],
  [
    [TreeIcon, 'left-0 size-10.5'],
    [RedGiftIcon, 'left-12.5 size-6 rotate-6'],
    [CreditIcon, 'left-5.5 size-8 -rotate-8', false],
    [GiftIcon, 'left-9 size-7'],
  ],
]

// 겹친 조각이 서로 붙어 보이지 않게, 카드 바탕색(--cut)으로 조각 둘레를 한 겹 따 낸다.
const cut =
  '[filter:drop-shadow(1.5px_0_0_var(--cut))_drop-shadow(-1.5px_0_0_var(--cut))_drop-shadow(0_-1.5px_0_var(--cut))]'

/** 충전 상품 카드의 그림. tier 는 상품 순서(0부터)이고, 준비한 그림보다 크면 마지막 그림을 쓴다. 카드가 --cut 에 바탕색을 넘긴다. */
export function CreditPackArt({ tier }: { readonly tier: number }) {
  const pieces = tiers[Math.min(tier, tiers.length - 1)] ?? []

  return (
    <span aria-hidden className="relative block h-10.5 w-20">
      {pieces.map(([Icon, position, outlined = true], index) => (
        <Icon key={index} className={`absolute bottom-0 origin-bottom ${outlined ? cut : ''} ${position}`} />
      ))}
    </span>
  )
}
