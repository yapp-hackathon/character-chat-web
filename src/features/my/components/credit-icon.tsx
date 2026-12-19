import { useId } from 'react'

/**
 * 크레딧 아이콘: 지팡이 사탕이 꽂힌 줄무늬 산타 양말(직접 그린 것). 빨강 · 흰색 · 초록 세 색의 납작한 그림이다.
 * 반짝임 · 광택 같은 장식은 넣지 않는다.
 */
export function CreditIcon({ className = 'size-5' }: { readonly className?: string }) {
  // 줄무늬 · 뒤꿈치 · 발끝을 양말 윤곽으로 잘라 내는 clipPath 의 id. 아이콘이 한 화면에 여러 개라 겹치지 않아야 한다.
  const clip = useId()
  const cane = 'M11.5 8V3.5a2.3 2.3 0 0 1 4.6 0v.8'

  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className}>
      <clipPath id={clip}>
        <path d="M6 7h8v5c0 .9.5 1.5 1.3 2l3 1.9c2.6 1.7 1.9 5.6-1.6 5.6h-6.2C7.9 21.5 6 19.5 6 16.9Z" />
      </clipPath>
      <path d={cane} fill="none" strokeWidth="2" strokeLinecap="round" className="stroke-on-accent" />
      <path d={cane} fill="none" strokeWidth="2" strokeDasharray="1.3 1.7" strokeDashoffset="1" className="stroke-festive" />
      <g transform="translate(0 2.7) scale(.89)">
        <g clipPath={`url(#${clip})`}>
          <path d="M0 0h24v24H0z" className="fill-festive" />
          <path d="M0 10.4h24v1.9H0z" className="fill-on-accent" />
          <circle cx="6" cy="21.5" r="4.6" className="fill-accent-ink" />
          <circle cx="20.2" cy="19.6" r="3.8" className="fill-accent-ink" />
          <path d="M0 7h24v1.3H0z" className="fill-canvas/20" />
        </g>
        <rect x="4.5" y="2.5" width="11" height="5.5" rx="2" className="fill-on-accent" />
      </g>
    </svg>
  )
}
