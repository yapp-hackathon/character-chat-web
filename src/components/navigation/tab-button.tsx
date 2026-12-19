import type { ReactNode } from 'react'
import { Link } from 'react-router'

type TabButtonProps = {
  readonly href: string
  /** 화면에 글자를 그리지 않으므로 스크린리더용 이름으로만 쓴다. */
  readonly label: string
  readonly selected: boolean
  readonly children: ReactNode
}

export function TabButton({ href, label, selected, children }: TabButtonProps) {
  return (
    <Link
      to={href}
      role="tab"
      aria-label={label}
      aria-selected={selected}
      className="relative flex h-12 flex-1 items-center justify-center rounded-full text-ink outline-none select-none [-webkit-touch-callout:none] focus-visible:ring-2 focus-visible:ring-accent-ink [&_svg]:size-6 [&_svg]:shrink-0"
    >
      {selected && (
        <span
          aria-hidden
          data-glass-highlight=""
          className="absolute inset-0 rounded-full bg-surface [[data-glass-moving]_&]:opacity-0"
        />
      )}
      {/* 선택된 아이콘 뒤로 강조색이 비스듬히 비치는 음영. 렌즈는 CSS filter 를 그리지 않으므로 이동 중에는 잠깐 빠진다 */}
      <span className={`relative z-20 flex ${selected ? 'drop-shadow-[2.5px_2.5px_0_var(--color-accent)]' : ''}`}>{children}</span>
    </Link>
  )
}
