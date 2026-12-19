import { useEffect, useRef } from 'react'

import characterUrl from '@/assets/stage-character.webp'

/**
 * 프레임 오른쪽 칸. 전신 캐릭터가 바닥에 서 있는 자리.
 * 그림 한 장만으로 살아 있어 보이게 하는 기본 움직임 두 가지를 걸어 둔다: 숨쉬기(animate-breathe)와
 * 커서 쪽으로 몸을 살짝 기울이는 따라보기. 눈 깜빡임 · 표정은 레이어가 나뉜 그림이 있어야 해서 여기 없다.
 * 지금 그림은 예시다 — Misskey 마스코트 "藍(Ai-chan)", © syuilo, MIT 라이선스
 * (https://commons.wikimedia.org/wiki/File:Ai-chan.png). 우리 캐릭터가 나오면 배경이 투명한 전신 이미지로
 * `src/assets/stage-character.webp` 만 바꾼다. 라이선스가 열려 있지 않은 남의 그림은 넣지 않는다.
 */
export function StageCharacter() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // 캐릭터 자리의 중심에서 커서까지의 방향(-1~1)만 CSS 변수로 넘기고, 움직임은 CSS 가 한다
    const follow = (event: PointerEvent) => {
      const box = el.getBoundingClientRect()
      const x = (event.clientX - (box.left + box.width / 2)) / innerWidth
      const y = (event.clientY - (box.top + box.height / 2)) / innerHeight
      el.style.setProperty('--look-x', String(Math.max(-1, Math.min(1, x * 2))))
      el.style.setProperty('--look-y', String(Math.max(-1, Math.min(1, y * 2))))
    }
    addEventListener('pointermove', follow)
    return () => removeEventListener('pointermove', follow)
  }, [])

  return (
    <aside ref={ref} className="group hidden items-end justify-center px-8 xl:flex">
      {/* 채팅방이 대화 중인 캐릭터를 여기로 보낸다(features/chat 의 ChatCharacter). 들어와 있는 동안 기본 그림은 숨긴다. */}
      <div id="chat-character-stage" className="self-center empty:hidden" />
      <div className="aspect-[9/20] h-[88%] max-w-full origin-bottom group-has-[figure]:hidden translate-x-[calc(var(--look-x,0)*14px)] translate-y-[calc(var(--look-y,0)*6px)] rotate-[calc(var(--look-x,0)*2deg)] transition-transform duration-500 ease-out">
        <img
          src={characterUrl}
          alt=""
          className="h-full w-full origin-bottom animate-breathe object-contain object-bottom motion-reduce:animate-none"
        />
      </div>
    </aside>
  )
}
