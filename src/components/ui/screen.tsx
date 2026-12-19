import type { ReactNode } from 'react'

type ScreenProps = {
  readonly title: string
  /** 제목 오른쪽에 놓는 것(크레딧 표시 등). */
  readonly action?: ReactNode
  readonly children: ReactNode
}

/** 화면 공통 골격: 프레임 안에서 스크롤하고, 탭 바에 가려지지 않게 하단 여백을 둔다. */
export function Screen({ title, action, children }: ScreenProps) {
  return (
    <div className="h-full overflow-y-auto overscroll-contain">
      <header className="sticky top-0 z-10 flex items-center justify-between bg-surface/80 px-5 pt-[calc(env(safe-area-inset-top)+16px)] pb-3 backdrop-blur">
        <h1 className="text-xl font-bold">{title}</h1>
        {action}
      </header>
      <main className="px-5 pb-(--tab-bar-inset)">{children}</main>
    </div>
  )
}
