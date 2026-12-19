import { useId } from 'react'

import irisUrl from '@/assets/stage-iris.webp'

// 표정 한 칸에서 (70, 110)을 원점으로 그린 눈꺼풀 안쪽 윤곽과 홍채 중심.
const eyes = {
  smile: {
    opening: 'M38 86 Q88 35 139 76 Q149 94 130 115 L86 121 Q50 118 38 86Z M270 80 Q306 28 374 82 Q360 117 333 117 L284 112 Q272 107 270 80Z',
    centers: [[102, 87], [313, 84]],
    width: 73,
  },
  wink: {
    opening: 'M273 67 Q309 19 372 80 Q362 104 337 106 Q303 99 283 97 Q274 89 273 67Z',
    centers: [[312, 75]],
    width: 71,
  },
  surprised: {
    opening: 'M42 87 Q94 17 141 73 Q152 110 125 121 Q62 134 42 87Z M272 78 Q318 10 371 84 Q358 128 293 119 Q272 113 272 78Z',
    centers: [[108, 87], [309, 85]],
    width: 60,
  },
  pout: {
    opening: 'M33 86 L141 88 Q140 110 128 120 L83 125 Q47 122 33 86Z M270 87 L376 83 Q364 118 330 123 L286 119 Q275 111 270 87Z',
    centers: [[100, 94], [313, 93]],
    width: 73,
  },
} as const

/** 눈꺼풀과 속눈썹은 원화에 남기고, 흰자 안에서만 홍채를 옮긴다. */
export function StageEyes({ shape }: { readonly shape: keyof typeof eyes }) {
  const id = useId()
  const { opening, centers, width } = eyes[shape]
  const height = width * (64 / 60)

  return (
    <svg aria-hidden viewBox="-70 -110 560 560" className="absolute inset-0 size-full motion-reduce:hidden">
      <defs>
        <clipPath id={id}>
          <path d={opening} />
        </clipPath>
        <clipPath id={`${id}-iris`} clipPathUnits="objectBoundingBox">
          <ellipse cx="0.5" cy="0.5" rx="0.49" ry="0.49" />
        </clipPath>
        <linearGradient id={`${id}-shade`} x2="0" y2="1">
          <stop stopColor="var(--color-canvas)" stopOpacity="0.2" />
          <stop offset="42%" stopColor="var(--color-canvas)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${id})`}>
        <rect width="420" height="140" className="fill-snow" />
        <g className="translate-x-[calc(var(--look-x,0)*13px)] translate-y-[calc(var(--glance-y,var(--look-y,0))*8px)] transition-transform duration-150 ease-out">
          {centers.map(([x, y]) => (
            <image
              key={x}
              href={irisUrl}
              x={x - width / 2}
              y={y - height / 2}
              width={width}
              height={height}
              clipPath={`url(#${id}-iris)`}
            />
          ))}
        </g>
      </g>
      <path d={opening} fill={`url(#${id}-shade)`} />
    </svg>
  )
}
