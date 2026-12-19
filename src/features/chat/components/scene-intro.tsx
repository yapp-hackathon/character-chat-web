import { useEffect, useState } from 'react'

import type { Character } from '@/types/character'
import type { ChatScenario } from '@/types/chat'

/** 타이틀 카드를 보여 주는 시간(ms). 지문 한두 줄을 읽을 만큼이다. 화면을 누르면 기다리지 않고 넘어간다. */
const holdMs = 2600
/** 위아래 막이 열리는 시간(ms). 아래 duration-600 과 맞춘다. */
const openMs = 600

/** 글자가 아래에서 살짝 떠오르며 나타난다. 줄마다 delay-* 로 차례를 둔다. */
const rise = 'transition duration-600 ease-spring motion-reduce:transition-none starting:translate-y-3 starting:opacity-0'
const panel = 'absolute inset-x-0 flex h-1/2 flex-col items-center bg-surface px-8 text-center transition-transform duration-600 ease-in-out motion-reduce:transition-none'

type SceneIntroProps = {
  readonly character: Character
  readonly scenario: ChatScenario
  /** 막이 다 열린 뒤에 부른다. 부모는 이때 이 컴포넌트를 치운다. */
  readonly onDone: () => void
}

/**
 * 채팅방에 처음 들어올 때 방을 덮는 타이틀 카드. 영화의 장면 제목처럼 세계관 제목과 첫 지문을 보여 주고,
 * 가운데 선을 따라 위아래로 갈라져 열리면서 채팅방이 드러난다. 방금 읽은 지문이 대화의 첫 줄로 이어진다.
 * 화면 전체가 버튼이라 누르면(Enter · Space 포함) 바로 열린다.
 */
export function SceneIntro({ character, scenario, onDone }: SceneIntroProps) {
  const [opening, setOpening] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setOpening(true), holdMs)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!opening) return
    const timer = window.setTimeout(onDone, openMs)
    return () => window.clearTimeout(timer)
  }, [opening, onDone])

  return (
    <button
      type="button"
      onClick={() => setOpening(true)}
      className={`absolute inset-0 z-40 overflow-hidden outline-none ${opening ? 'pointer-events-none' : ''}`}
    >
      <span className={`${panel} top-0 justify-end pb-7 ${opening ? '-translate-y-full' : ''}`}>
        <span className={`text-xs font-semibold tracking-widest text-accent-ink ${rise}`}>{character.name} · 첫 장면</span>
        <span className={`mt-3 text-2xl font-bold delay-150 ${rise}`}>{scenario.worldTitle}</span>
        {/* 막이 갈라지는 자리. 가운데에서 양쪽으로 그어진다. */}
        <span
          aria-hidden
          className="absolute inset-x-8 bottom-0 h-px bg-line transition-transform delay-300 duration-600 ease-spring motion-reduce:transition-none starting:scale-x-0"
        />
      </span>
      <span className={`${panel} bottom-0 pt-7 ${opening ? 'translate-y-full' : ''}`}>
        <span className={`leading-relaxed text-ink-muted delay-500 ${rise}`}>{scenario.opening}</span>
        <span className={`mt-auto pb-[calc(env(safe-area-inset-bottom)+32px)] text-xs text-ink-muted delay-1000 ${rise}`}>
          화면을 누르면 바로 시작해요
        </span>
      </span>
    </button>
  )
}
