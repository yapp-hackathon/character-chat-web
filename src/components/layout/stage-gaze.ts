const clamp = (value: number) => Math.max(-1, Math.min(1, value))

/** 몸은 제자리에 두고 눈동자만 커서와 휠을 따라간다. */
export function trackStageGaze(frame: HTMLDivElement | null) {
  if (!frame) return
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let paint = 0
  let restore = 0
  let x = 0
  let y = 0

  const aim = (event: MouseEvent) => {
    x = event.clientX
    y = event.clientY
    if (paint) return
    paint = requestAnimationFrame(() => {
      paint = 0
      const box = frame.getBoundingClientRect()
      if (!box.width) return
      const closeUp = frame.dataset.closeUp === 'true'
      const dx = x - box.left - box.width * (closeUp ? 740 / 1500 : 439 / 887)
      const dy = y - box.top - box.height * (closeUp ? 610 / 2000 : 306 / 1774)
      frame.style.setProperty('--look-x', String(clamp(dx / (box.width * 0.45))))
      frame.style.setProperty('--look-y', String(clamp(dy / (box.height * 0.5)) * 0.7))
    })
  }

  const follow = (event: PointerEvent) => {
    if (!reduced.matches && event.pointerType === 'mouse') aim(event)
  }
  const glance = (event: WheelEvent) => {
    if (reduced.matches || event.ctrlKey || !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return
    aim(event)
    frame.style.setProperty('--glance-y', String(Math.sign(event.deltaY)))
    clearTimeout(restore)
    restore = window.setTimeout(() => frame.style.removeProperty('--glance-y'), 300)
  }
  const reset = () => {
    cancelAnimationFrame(paint)
    paint = 0
    clearTimeout(restore)
    frame.style.removeProperty('--glance-y')
    frame.style.removeProperty('--look-x')
    frame.style.removeProperty('--look-y')
  }

  addEventListener('pointermove', follow)
  addEventListener('wheel', glance, { capture: true, passive: true })
  addEventListener('blur', reset)
  document.documentElement.addEventListener('pointerleave', reset)
  reduced.addEventListener('change', reset)
  return () => {
    reset()
    removeEventListener('pointermove', follow)
    removeEventListener('wheel', glance, true)
    removeEventListener('blur', reset)
    document.documentElement.removeEventListener('pointerleave', reset)
    reduced.removeEventListener('change', reset)
  }
}
