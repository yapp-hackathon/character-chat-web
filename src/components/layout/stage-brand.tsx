import { useId } from 'react'
import { Link } from 'react-router'

import appStoreBadgeUrl from '@/assets/app-store-badge.svg'
import googlePlayBadgeUrl from '@/assets/google-play-badge.png'
import installQrUrl from '@/assets/install-qr.svg'
import { tabRoutes } from '@/constants/tab-routes'

const homeTab = tabRoutes.find(tab => tab.name === 'home')!

/**
 * 글자 속을 지나는 빛의 길(쓰는 순서)과, 빛이 그 길에 들어서는 시각. ㄹ 은 윗줄 → 목을 지나 되돌아오기 → 아랫줄.
 * 지연 = 앞선 길들의 길이 합 ÷ 빛의 속도(초당 315) 라서 빛 한 줄기가 획에서 획으로 이어져 흐르는 것처럼 보인다.
 * 길을 고치면 지연도 다시 계산한다. 속도는 global.css 의 glide(340 을 6초의 18% 에 지난다)에서 나온다.
 */
const strokes = [
  ['M44 36 C44 60 30 72 2 75', '[animation-delay:0s]'],
  ['M46 71 L84 76', '[animation-delay:0.2s]'],
  ['M1 105 H87', '[animation-delay:0.32s]'],
  ['M90 47 H164 L96 76 H171', '[animation-delay:0.6s]'],
  ['M87 105 H174', '[animation-delay:1.3s]'],
  ['M176 41 H252 L182 61 H258', '[animation-delay:1.58s]'],
  ['M173 83.5 H260', '[animation-delay:2.3s]'],
  ['M175 106 H243 V122', '[animation-delay:2.57s]'],
] as const

const badges = [
  { src: googlePlayBadgeUrl, alt: 'Google Play 에서 다운로드' },
  { src: appStoreBadgeUrl, alt: 'App Store 에서 다운로드' },
] as const

/** 프레임 왼쪽 칸. 로고와 앱 설치 안내(QR · 스토어 배지)가 있다. */
export function StageBrand() {
  const id = useId()

  return (
    <aside className="hidden items-center justify-center px-10 xl:flex">
      {/* 폭은 여기(w-58) 한 곳에서만 바꾼다: 로고의 글자와 아래 설치 안내가 같은 폭을 따르고, 안의 것들은 비율로 따라온다 */}
      <div className="flex w-58 max-w-full flex-col gap-10">
        <Link
          to={homeTab.href}
          aria-label="스르륵 홈으로 이동"
          className="block rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-accent-ink focus-visible:ring-offset-8 focus-visible:ring-offset-canvas"
        >
          <svg aria-hidden="true" viewBox="-14.7 32 265.7 90" className="w-full overflow-visible">
            <defs>
              <clipPath id={`${id}-shape`}>
                <use href="#brand-wordmark" />
              </clipPath>
              <filter id={`${id}-soft`} x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="1.2" />
              </filter>
            </defs>
            <g transform="skewX(-8)">
              <use href="#brand-wordmark" className="fill-ink" />
              <g clipPath={`url(#${id}-shape)`} className="motion-reduce:hidden">
                <g filter={`url(#${id}-soft)`} fill="none" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="60 1000">
                  {strokes.map(([d, delay]) => (
                    <path key={d} d={d} className={`animate-glide stroke-accent-ink ${delay}`} />
                  ))}
                </g>
              </g>
              {/* 시즌 장식: '륵' 모서리에 걸친 산타 모자. 흰 털은 글자와 같은 색이라 바탕색 선으로 떼어 놓는다. viewBox 는 글자 끝에 맞춘 것이라 모자는 그 밖으로 삐져나간다(svg 의 overflow-visible). 시즌이 끝나면 이 g 만 걷는다 */}
              <g transform="translate(248 33) rotate(24)">
                <path d="M-17 -3 C-17 -20 -10 -36 2 -38 C14 -40 28 -30 32 -12 C27 -19 22 -22 18 -20 C17 -14 17 -8 17 -3 Z" className="fill-festive" />
                {/* 끝이 접혀 늘어지는 자리의 주름 */}
                <path d="M18 -20 C13 -21 10 -19 8 -16" fill="none" strokeWidth={1.2} strokeLinecap="round" className="stroke-canvas/25" />
                <g className="fill-ink stroke-canvas" strokeWidth={2}>
                  <rect x={-21} y={-6} width={42} height={12} rx={6} />
                  <circle cx={33} cy={-9} r={6} />
                </g>
              </g>
            </g>
          </svg>
        </Link>
        {/*
          자리표시: QR 은 점으로 트리를 그려 넣은 장식이라 스캔되지 않고 배지는 눌리지 않는다. 주소가 정해지면 진짜 QR 로 바꾸고 배지를 a 로 감싼다.
          배지는 Apple · Google 이 배포한 공식 그림이다. 그림 파일은 고치지 않고, 아래 틀로 둘의 크기와 테두리만 맞춘다.
        */}
        <div className="grid grid-cols-[2fr_3fr] items-center gap-3">
          <img src={installQrUrl} alt="" className="aspect-square w-full rounded-xl [image-rendering:pixelated]" />
          <div className="flex flex-col gap-2">
            {badges.map(({ src, alt }) => (
              // 두 그림은 폭 · 모서리 · 테두리 결이 서로 달라서, 같은 틀에 맞춰 넣고(가장자리 1~2px 가 잘린다) 같은 테두리를 덧씌운다
              <div
                key={src}
                className="relative aspect-33/10 overflow-hidden rounded-[7px] after:absolute after:inset-0 after:rounded-[7px] after:border after:border-ink-muted"
              >
                <img src={src} alt={alt} className="size-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  )
}
