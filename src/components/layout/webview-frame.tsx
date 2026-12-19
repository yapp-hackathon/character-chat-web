import type { ReactNode } from 'react'

import { StageAside } from './stage-aside'

/** 모든 화면은 이 웹뷰 폭 프레임 안에서만 그려진다. 데스크톱의 남는 폭은 StageAside 몫이다. */
export function WebviewFrame({ children }: { readonly children: ReactNode }) {
  return (
    <div className="flex h-dvh justify-center lg:gap-16">
      <StageAside />
      <div className="relative isolate h-full w-full max-w-[430px] overflow-hidden bg-surface">{children}</div>
    </div>
  )
}
