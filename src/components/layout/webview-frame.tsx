import type { ReactNode } from 'react'

import { StageBrand } from './stage-brand'
import { StageCharacter } from './stage-character'

/**
 * 모든 화면은 이 웹뷰 폭 프레임 안에서만 그려진다.
 * 1280px 이상에서는 로고 | 앱 | 캐릭터 3칸이 된다. 옆 칸 비율은 4:6 — 캐릭터 쪽을 넓게 주되
 * 로고 칸에도 로고와 스토어 링크가 들어갈 폭을 남긴 값이다. 그보다 좁으면 앱만 가운데 둔다.
 */
export function WebviewFrame({ children }: { readonly children: ReactNode }) {
  return (
    <div className="grid h-dvh grid-rows-1 xl:grid-cols-[minmax(0,4fr)_460px_minmax(0,6fr)]">
      <StageBrand />
      <div className="relative isolate mx-auto h-full w-full max-w-[460px] overflow-hidden bg-surface">{children}</div>
      <StageCharacter />
    </div>
  )
}
