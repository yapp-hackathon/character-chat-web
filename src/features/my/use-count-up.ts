import { useEffect, useRef, useState } from 'react'

/** 값이 바뀌면 그 값까지 0.9초 동안 세어 올라가는(내려가는) 숫자를 돌려준다. 모션 축소 환경에서는 바로 바뀐다. */
export function useCountUp(value: number) {
  const [shown, setShown] = useState(value)
  const shownRef = useRef(value)

  useEffect(() => {
    const from = shownRef.current
    if (from === value) return
    const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 900
    const start = performance.now()
    let frame = requestAnimationFrame(function tick(now) {
      const progress = duration ? Math.min(1, (now - start) / duration) : 1
      // 처음에 빨리 오르고 끝에서 잦아든다(ease-out cubic)
      const next = Math.round(from + (value - from) * (1 - (1 - progress) ** 3))
      shownRef.current = next
      setShown(next)
      if (progress < 1) frame = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(frame)
  }, [value])

  return shown
}
