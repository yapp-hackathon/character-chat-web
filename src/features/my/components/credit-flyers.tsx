import type { RefObject } from 'react'

import { CreditIcon } from '@/components/ui'

const flyers = ['a', 'b', 'c', 'd', 'e']

/**
 * 날아갈 양말들. 평소에는 안 보이고, 감싼 요소(relative)의 가운데에서 출발한다. fly-credits.ts 의 flyCredits 가 움직인다.
 * 바깥 요소는 가로, 안쪽 요소는 세로로 움직인다. will-change 는 날아가며 크기가 바뀔 때 매 프레임 다시 그리지 않게 하려는 것이다.
 */
export function CreditFlyers({ ref }: { readonly ref: RefObject<HTMLSpanElement | null> }) {
  return (
    <span ref={ref} aria-hidden className="pointer-events-none absolute inset-0 z-20">
      {flyers.map(id => (
        <span key={id} className="absolute top-1/2 left-1/2 -mt-3 -ml-3 will-change-transform">
          <span className="block opacity-0 will-change-[transform,opacity]">
            <CreditIcon className="size-6" />
          </span>
        </span>
      ))}
    </span>
  )
}
