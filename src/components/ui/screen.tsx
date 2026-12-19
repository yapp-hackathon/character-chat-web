import { useState, type ReactNode } from 'react'

type ScreenProps = {
  readonly title: string
  /** 스크롤 맨 위에서 제목 자리에 대신 보이는 것(홈의 로고). 내리면 title 로 바뀐다. action 이 있는 화면에서만 바뀐다. */
  readonly brand?: ReactNode
  /** 제목 오른쪽에 놓는 것(크레딧 표시 등). 있으면 스크롤을 내릴 때 이것은 사라지고 제목이 가운데로 온다. */
  readonly action?: ReactNode
  readonly children: ReactNode
  readonly headerLeading?: ReactNode
  readonly footer?: ReactNode
}

/** 화면 공통 골격: 프레임 안에서 스크롤하고, 탭 바에 가려지지 않게 하단 여백을 둔다. */
export function Screen({ title, brand, action, children, headerLeading, footer }: ScreenProps) {
  // 스크롤 양을 그대로 따라가면 빠르게 넘길 때 뚝 바뀌어 보여서, 조금 내린 순간을 기점으로 정해진 시간 동안 옮긴다
  const [scrolled, setScrolled] = useState(false)

  return (
    <div
      onScroll={action ? event => setScrolled(event.currentTarget.scrollTop > 16) : undefined}
      className={footer ? 'flex h-full flex-col' : 'h-full overflow-y-auto overscroll-contain'}
    >
      <header className="@container sticky top-0 z-10 flex shrink-0 items-center gap-3 bg-surface/80 px-5 pt-[calc(env(safe-area-inset-top)+16px)] pb-3 backdrop-blur">
        {headerLeading}
        <h1 className="flex flex-1 text-xl font-bold">
          {/* 50cqw 는 제목 줄(@container) 안쪽 폭의 절반이다. 자리를 옮기는 움직임이라 in-out, 동작 줄이기에서는 옮겨 가지 않고 바로 놓인다 */}
          <span
            className={`grid transition-[translate,scale] duration-450 ease-in-out-strong *:col-start-1 *:row-start-1 *:transition-opacity *:duration-300 *:ease-out-strong motion-reduce:transition-none ${
              scrolled ? 'translate-x-[calc(50cqw-50%)] scale-85' : ''
            }`}
          >
            {/* 나타나는 쪽은 조금 늦게 떠올라, 사라지는 쪽과 글자가 겹쳐 보이는 시간을 줄인다 */}
            {brand && <span className={scrolled ? 'opacity-0' : 'delay-150'}>{brand}</span>}
            <span className={`justify-self-center ${brand && !scrolled ? 'opacity-0' : 'delay-150'}`}>{title}</span>
          </span>
        </h1>
        {/* flex: 안의 자리 표시(span)가 정해 둔 크기를 잃지 않게 한다. invisible: 다 사라진 뒤에는 누르기 · 포커스에서도 뺀다 */}
        {action && (
          <div className={`flex shrink-0 transition-[opacity,visibility] duration-300 ease-out-strong ${scrolled ? 'invisible opacity-0' : ''}`}>
            {action}
          </div>
        )}
      </header>
      {/* scrollbar-thin: 스크롤바는 global.css 에서 기본으로 숨긴다. 하단 고정 영역(footer)이 있는 화면(채팅방)은 내용이 길어 위치를 보여 준다. */}
      <main className={footer ? 'scrollbar-thin min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-4' : 'px-5 pb-(--tab-bar-inset)'}>{children}</main>
      {footer}
    </div>
  )
}
