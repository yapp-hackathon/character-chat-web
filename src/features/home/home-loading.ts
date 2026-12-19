import { useEffect, useState } from 'react'
import { preload } from 'react-dom'

import { me } from '@/data/me'
import type { Character } from '@/types/character'

import { homeBanners } from './banner-data'

// HTML → 앱 실행 → 사진 두 장 → 홈 렌더링. 내려받은 바이트 대신 준비가 끝난 단계를 센다.
function setProgress(step: number) {
  document.getElementById('splash-progress')?.setAttribute('aria-valuenow', String(step))
}

/** 첫 줄 사진만 먼저 준비한다. 느린 연결에서는 나머지 화면을 먼저 보여 준다. */
export function useHomeLoading(characters: readonly Character[]) {
  // 앱 안에서 다른 탭을 거쳐 돌아오면 스플래시와 사진 대기를 생략한다.
  const [loading, setLoading] = useState(() => !!document.querySelector('#splash:not([data-exiting])'))
  const first = characters[0]?.imageUrl
  const second = characters[1]?.imageUrl

  // 스플래시 뒤에 가려진 첫 배너는 즉시 요청한다. 나머지 이미지는 첫 줄을 기다리지 않게 한다.
  homeBanners.forEach((banner, index) => {
    if (banner.coverUrl) preload(banner.coverUrl, { as: 'image', fetchPriority: index === 0 ? 'high' : 'low' })
  })
  for (const character of characters.slice(2)) {
    if (character.imageUrl) preload(character.imageUrl, { as: 'image', fetchPriority: 'low' })
  }
  if (me.imageUrl) preload(me.imageUrl, { as: 'image', fetchPriority: 'low' })

  useEffect(() => {
    if (!loading) return
    let active = true
    const ready = () => {
      if (!active) return
      active = false
      setLoading(false)
    }
    let step = 2
    setProgress(step)
    const photos = [first, second].map(async url => {
      try {
        if (!url) return
        const image = new Image()
        image.fetchPriority = 'high'
        image.src = url
        await image.decode()
      } finally {
        if (active) setProgress(++step)
      }
    })
    const timer = window.setTimeout(ready, 900)
    Promise.allSettled(photos).then(ready)
    return () => {
      active = false
      window.clearTimeout(timer)
    }
  }, [loading, first, second])

  return loading
}

/** 홈이 그려진 뒤 한 번만 걷는다. 번들을 받느라 기다린 시간은 다시 기다리지 않는다. */
export function finishSplash() {
  const splash = document.getElementById('splash')
  if (!splash || splash.dataset.exiting) return
  splash.dataset.exiting = 'true'
  setProgress(5)
  const remove = () => {
    document.getElementById('root')!.inert = false
    splash.remove()
    try {
      localStorage.setItem(splash.dataset.key!, '1')
    } catch {
      // 저장이 차단된 경우 다음 방문에는 다시 표시된다.
    }
  }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return remove()

  const elapsed = performance.now() - Number(splash.dataset.started)
  const fade = splash.animate([{ opacity: 1 }, { opacity: 0 }], {
    // 로고가 흰색으로 차는 500ms 뒤에 완성된 모양을 잠시 보여 준다.
    delay: Math.max(600, 800 - elapsed),
    duration: 320,
    easing: 'ease-in-out',
    fill: 'forwards',
  })
  fade.onfinish = remove
}
