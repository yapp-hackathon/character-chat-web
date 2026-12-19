import type { ReactNode } from 'react'

type ScreenProps = {
  readonly title: string
  /** 제목 오른쪽에 놓는 것(크레딧 표시 등). */
  readonly action?: ReactNode
  readonly children: ReactNode
  readonly headerLeading?: ReactNode
  readonly footer?: ReactNode
}

/** 화면 공통 골격: 프레임 안에서 스크롤하고, 탭 바에 가려지지 않게 하단 여백을 둔다. */
export function Screen({ title, action, children, headerLeading, footer }: ScreenProps) {
  return (
    <div className={footer ? 'flex h-full flex-col' : 'h-full overflow-y-auto overscroll-contain'}>
      <header className="sticky top-0 z-10 flex shrink-0 items-center gap-3 bg-surface/80 px-5 pt-[calc(env(safe-area-inset-top)+16px)] pb-3 backdrop-blur">
        {headerLeading}
        <h1 className="flex-1 text-xl font-bold">{title}</h1>
        {action}
      </header>
      <main className={footer ? 'min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-4' : 'px-5 pb-(--tab-bar-inset)'}>{children}</main>
      {footer}
    </div>
  )
}
