import type { ReactNode } from 'react'
import { Link } from 'react-router'

type TabButtonProps = {
  readonly href: string
  /** 화면에 글자를 그리지 않으므로 스크린리더용 이름으로만 쓴다. */
  readonly label: string
  readonly selected: boolean
  /** 강조색 음영을 켤지. 보통은 선택된 탭이고, 누른 채 끄는 동안에는 렌즈가 올라가 있는 탭이다. */
  readonly lit: boolean
  readonly children: ReactNode
}

export function TabButton({ href, label, selected, lit, children }: TabButtonProps) {
  return (
    <Link
      to={href}
      role="tab"
      aria-label={label}
      aria-selected={selected}
      className="relative flex h-13 flex-1 items-center justify-center rounded-full text-ink outline-none select-none [-webkit-touch-callout:none] focus-visible:ring-2 focus-visible:ring-accent-ink [&_svg]:size-6 [&_svg]:shrink-0"
    >
      {/* 알약은 반투명이다: 바가 이미 뒤를 흐리게 깔아 두므로(backdrop-blur) 투명도만 줘도 흐린 배경이 비친다. 농도는 /50 한 곳. */}
      {selected && (
        <span
          aria-hidden
          data-glass-highlight=""
          className="absolute inset-0 rounded-full bg-surface/50 [[data-glass-moving]_&]:opacity-0"
        />
      )}
      {/*
        선택된(끄는 동안에는 렌즈가 올라간) 아이콘 뒤로 강조색이 비스듬히 비치는 음영. 렌즈는 CSS filter 를 그리지 못하므로, 그 아이콘을
        렌즈 캔버스(z-30) 위로 올려 유리가 도착하는 동안에도 보이게 하고, 누른 순간부터 서서히 자라나게 한다.
      */}
      <span
        className={`relative flex transition-[filter] delay-100 duration-300 ease-out motion-reduce:transition-none ${
          lit ? 'z-40 drop-shadow-[2.5px_2.5px_0_var(--color-accent)]' : 'z-20 drop-shadow-[0_0_0_transparent]'
        }`}
      >
        {children}
      </span>
    </Link>
  )
}
