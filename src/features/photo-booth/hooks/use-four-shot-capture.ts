import { useEffect, useRef, useState, type RefObject } from 'react'

import { capturePhoto } from '@/features/photo-booth/capture-photo'

export function useFourShotCapture(videoRef: RefObject<HTMLVideoElement | null>, previewRef: RefObject<HTMLDivElement | null>, mirrored: boolean, onComplete: (photos: readonly string[]) => void) {
  const [photos, setPhotos] = useState<readonly string[]>([])
  const [countdown, setCountdown] = useState<number | null>(null)
  const [error, setError] = useState('')
  const timerRef = useRef<number | null>(null)

  function cancel() {
    if (timerRef.current !== null) window.clearInterval(timerRef.current)
    timerRef.current = null
    setCountdown(null)
  }

  function start() {
    if (timerRef.current !== null) return
    const video = videoRef.current
    const preview = previewRef.current
    const image = preview?.querySelector<HTMLImageElement>('[data-camera-frame]')
    if (!video || video.readyState < 2 || !preview || !image?.complete || !image.naturalWidth) {
      setError('카메라와 프레임이 준비된 뒤 다시 시도해 주세요.')
      return
    }
    setError('')
    setPhotos([])
    let remaining = 3
    let taken = 0
    const completed: string[] = []
    setCountdown(remaining)
    timerRef.current = window.setInterval(() => {
      remaining -= 1
      if (remaining > 0) { setCountdown(remaining); return }
      try {
        const photo = capturePhoto(video, preview, mirrored)
        completed.push(photo)
        setPhotos([...completed])
        taken += 1
        if (taken === 4) { cancel(); onComplete(completed); return }
        remaining = 3
        setCountdown(remaining)
      } catch {
        cancel()
        setError('촬영이 중단됐어요. 카메라와 프레임을 확인하고 다시 촬영해 주세요.')
      }
    }, 1000)
  }

  useEffect(() => {
    function onVisibility() { if (document.hidden) cancel() }
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
      if (timerRef.current !== null) window.clearInterval(timerRef.current)
    }
  }, [])

  return { photos, countdown, error, start, cancel, capturing: countdown !== null }
}
