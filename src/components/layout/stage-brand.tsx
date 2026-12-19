import { useId } from 'react'

import appIconUrl from '@/assets/app-icon.webp'
import appStoreBadgeUrl from '@/assets/app-store-badge.svg'
import googlePlayBadgeUrl from '@/assets/google-play-badge.png'
import installQrUrl from '@/assets/install-qr.svg'

/**
 * 워드마크 "스르륵". Gasoek One(가석원, SIL OFL 1.1 — https://github.com/JAMO-TYPEFACE/Gasoek)의 세 글자를
 * 외곽선으로 옮긴 것이라 폰트 파일을 싣지 않는다. 1em = 100, 자간 -0.02em.
 */
const shape =
  'M46.3 83.2 47.5 73Q40.6 80.6 29.9 84.8Q19.2 89 5.2 88.9L1.8 60.5Q10 59.2 15.9 56.8Q21.8 54.5 25 49.9Q28.2 45.3 28.2 37.4H59.7Q59.7 49.2 55.9 59.1Q66 59.4 73.8 60.5Q81.5 61.7 85.1 62.7L81.4 88.5Q79.3 88 74.4 86.9Q69.4 85.8 62.2 84.7Q55.1 83.6 46.3 83.2ZM1.8 117.5V92.3H86.4V117.5Z M90.7 86.4 90.6 59.8H125V57.1H90.6V36.9H168.6V57.7Q168.6 58.7 165.5 60.5Q162.4 62.4 155.2 64Q147.9 65.7 135.2 66.3V69Q145.2 68.5 151.7 67.5Q158.1 66.4 161.7 65.2Q165.3 64 166.9 63.1Q168.4 62.2 168.6 62.1L168.7 62.2L171.4 85.4Q171 86.3 167.6 87Q164.1 87.7 158.6 88.2Q153.1 88.6 146.3 88.8Q139.5 89 132.2 89Q124.9 89.1 118 88.9Q111.1 88.7 105.2 88.4Q99.4 88.1 95.6 87.6Q91.7 87.1 90.7 86.4ZM172.6 117.5H88V92.3H172.6Z M177.4 70.1 177.3 50H210.7V48.2H177.3V33.8H255.7V47.4Q255.7 48.6 252.8 50.2Q249.8 51.8 242.7 53Q235.5 54.2 222.7 54.3V56.1Q232.7 56 238.9 55.2Q245.2 54.5 248.7 53.5Q252.1 52.6 253.6 51.8Q255.1 51.1 255.7 50.9L255.8 51L257.6 68.7Q257.1 69.4 253 70Q248.8 70.5 242.2 70.8Q235.6 71.2 227.7 71.4Q219.7 71.6 211.6 71.6Q203.5 71.7 196.4 71.5Q189.3 71.4 184.2 71Q179.1 70.7 177.4 70.1ZM173.8 92.9V74H259.3V92.9ZM175.6 95.3H256.6V120.2H228.7V116.4H175.6Z'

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
        <img src={appIconUrl} alt="" className="size-18 self-center rounded-2xl" />
        <svg role="img" aria-label="스르륵" viewBox="-14.7 32 265.7 90" className="w-full overflow-visible">
          <defs>
            <clipPath id={`${id}-shape`}>
              <path d={shape} />
            </clipPath>
            <filter id={`${id}-soft`} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="1.2" />
            </filter>
          </defs>
          <g transform="skewX(-8)">
            <path d={shape} className="fill-ink" />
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
