import { Heart, ZoomIn, ZoomOut } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import characterUrl from '@/assets/stage-character.webp'
import expressionsUrl from '@/assets/stage-expressions.webp'
import fullUrl from '@/assets/stage-full.webp'

import { StageEyes } from './stage-eyes'
import { trackStageGaze } from './stage-gaze'

// 표정과 확대 버튼은 개발 중에 직접 켰을 때만 표시한다.
const showControls = import.meta.env.DEV && import.meta.env.VITE_STAGE_CONTROLS === 'true'

// 표정 시트의 왼쪽부터 한 칸씩. 버튼을 다시 누르면 같은 표정으로 동작만 한 번 더 한다.
const expressions = [
  { label: '미소', eyes: 'smile', crop: 'object-left', blinkMs: 120 },
  { label: '윙크', eyes: 'wink', crop: 'object-[25%_center]', blinkMs: 105 },
  { label: '활짝', eyes: null, crop: 'object-center', blinkMs: 0 },
  { label: '깜짝', eyes: 'surprised', crop: 'object-[75%_center]', blinkMs: 80 },
  { label: '삐침', eyes: 'pout', crop: 'object-right', blinkMs: 160 },
] as const
type Expression = (typeof expressions)[number]
const [smile, , laugh] = expressions

// 왼쪽은 기본 포즈, 오른쪽은 양손이 더 벌어지는 손하트의 소매 윤곽이다.
const poseMask = 'mask-[url(/src/assets/stage-pose-mask.svg)] mask-size-[200%_100%] mask-no-repeat'

// 버튼은 즉시 표시한다. 120ms 대기와 300ms 페이드가 끝날 때까지 마지막 선택만 남긴다.
const poseChange = {
  swapMs: 120 + 300,
  fadeOut: 'delay-120 duration-300 ease-in-out motion-safe:opacity-88',
  fadeIn: 'duration-480 ease-in-out',
}

// 얼굴과 두 손, 손목까지 한 번에 교체한다. 그림마다 리본과 눈이 같은 자리에 오도록 맞춘 좌표다.
const full = {
  src: fullUrl,
  frame: `aspect-[1/2] w-[min(90%,45dvh)] ${showControls ? 'max-w-[calc(50dvh-3.75rem)]' : ''}`,
  pose: 'left-[33.484%] top-[11.838%] w-[32.018%]',
}
const bust = {
  src: characterUrl,
  frame: 'absolute -bottom-[3%] aspect-3/4 w-[90%] max-w-[67.5dvh]',
  pose: 'left-[30.666667%] top-[21%] w-[37.333333%]',
}
const button =
  'flex w-14 cursor-pointer flex-col items-center gap-1.5 rounded-2xl py-2 text-xs font-semibold text-ink-muted transition-colors outline-none hover:bg-ink/10 hover:text-ink active:bg-ink/15 focus-visible:ring-2 focus-visible:ring-accent-ink aria-pressed:text-accent-ink'

/** 오른쪽 칸 중앙에 전신을 보여 주고, 채팅방에서는 대화 상대에게 자리를 내준다. */
export function StageCharacter() {
  const lids = useRef<HTMLImageElement>(null)
  const heart = useRef<SVGSVGElement>(null)
  const reaction = useRef<Animation | undefined>(undefined)
  const [selected, setSelected] = useState<Expression>(smile)
  const [expression, setExpression] = useState<Expression>(smile)
  const [closeUp, setCloseUp] = useState(false)
  const changing = selected !== expression
  const view = closeUp ? bust : full
  const Zoom = closeUp ? ZoomOut : ZoomIn

  function playReaction(next: Expression) {
    reaction.current?.cancel()
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // 손은 한 컷씩 바꾸고, 표정이 바뀌는 순간에만 눈을 감는다. 활짝 웃을 땐 손 안에 하트가 맺힌다.
    reaction.current = next.eyes
      ? lids.current?.animate({ opacity: [1, 1] }, next.blinkMs)
      : heart.current?.animate(
          { opacity: [0, 1, 1, 0], scale: [0.7, 1, 1, 1.08] },
          { duration: 720, easing: 'ease-out' },
        )
  }

  // 두 포즈를 겹치지 않고 캐릭터 전체가 가장 옅을 때 손과 얼굴을 함께 교체한다.
  useEffect(() => {
    if (selected === expression) return
    const timer = window.setTimeout(() => {
      setExpression(selected)
      playReaction(selected)
    }, poseChange.swapMs)
    return () => window.clearTimeout(timer)
  }, [selected, expression])

  function selectExpression(next: Expression) {
    setSelected(next)
    if (next === expression || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setExpression(next)
      playReaction(next)
    }
  }

  return (
    <aside className="group hidden items-center justify-center xl:flex">
      <div id="chat-character-stage" className="empty:hidden" />
      <div className="relative flex size-full flex-col items-center justify-center overflow-hidden group-has-[figure]:hidden">
        <div
          ref={trackStageGaze}
          data-close-up={closeUp}
          className={`pointer-events-none shrink-0 select-none motion-safe:transition-opacity ${view.frame} ${
            changing ? poseChange.fadeOut : poseChange.fadeIn
          }`}
        >
          <div className="relative size-full origin-bottom motion-safe:animate-breathe">
            <img key={view.src} src={view.src} loading="lazy" alt={`산타 옷을 입은 캐릭터의 ${expression.label} 표정`} className="size-full" />
            <div className={`absolute aspect-square ${view.pose} ${poseMask} ${expression === laugh ? 'mask-right' : 'mask-left'}`}>
              <img src={expressionsUrl} loading="lazy" alt="" className={`size-full object-cover ${expression.crop}`} />
              {expression.eyes && <StageEyes shape={expression.eyes} />}
              <img
                ref={lids}
                src={expressionsUrl}
                loading="lazy"
                alt=""
                className={`absolute inset-0 size-full object-cover ${laugh.crop} opacity-0 ${expression === smile ? 'motion-safe:animate-blink' : ''} ${
                  expression.eyes === 'wink' ? '[clip-path:inset(24%_16%_57%_58%_round_9%)]' : '[clip-path:inset(24%_16%_57%_15%_round_9%)]'
                }`}
              />
              <Heart ref={heart} aria-hidden className="absolute top-[68%] left-[45.5%] size-[10%] fill-snow stroke-none opacity-0" />
            </div>
          </div>
        </div>
        {showControls && (
          <div
            role="group"
            aria-label="캐릭터 표정과 크기"
            className={`flex shrink-0 items-center gap-1 rounded-3xl border border-ink/15 bg-surface/90 p-2 shadow-xl backdrop-blur-md ${closeUp ? 'absolute bottom-6' : 'mb-6'}`}
          >
            {expressions.map(item => (
              <button key={item.label} type="button" aria-pressed={item === selected} onClick={() => selectExpression(item)} className={button}>
                <img
                  src={expressionsUrl}
                  loading="lazy"
                  alt=""
                  draggable={false}
                  className={`size-9 rounded-full object-cover ${item.crop} ${item === selected ? 'ring-2 ring-accent-ink ring-offset-2 ring-offset-surface' : ''}`}
                />
                {item.label}
              </button>
            ))}
            <span aria-hidden className="mx-1 h-9 w-px bg-line" />
            <button type="button" onClick={() => setCloseUp(!closeUp)} className={button}>
              <Zoom aria-hidden className="size-9 p-1.5" />
              {closeUp ? '전신' : '확대'}
            </button>
          </div>
        )}
      </div>
    </aside>
  )
}
