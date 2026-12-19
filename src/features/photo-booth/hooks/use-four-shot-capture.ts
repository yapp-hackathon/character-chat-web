import { useEffect, useRef, useState, type RefObject } from 'react'

import { capturePhoto } from '@/features/photo-booth/capture-photo'

export function useFourShotCapture(videoRef: RefObject<HTMLVideoElement | null>, previewRef: RefObject<HTMLDivElement | null>, mirrored: boolean, onComplete: (photos: readonly string[]) => void) {
  const [photos, setPhotos] = useState<readonly string[]>([])
  const [countdown, setCountdown] = useState<number | null>(null)
  const [preparing, setPreparing] = useState(false)
  const [error, setError] = useState('')
  const [flash, setFlash] = useState(false)
  const [frameIndex, setFrameIndex] = useState(0)
  const timerRef = useRef<number | null>(null)
  const flashTimerRef = useRef<number | null>(null)

  function cancel() {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    if (flashTimerRef.current !== null) window.clearTimeout(flashTimerRef.current)
    timerRef.current = null
    flashTimerRef.current = null
    setCountdown(null)
    setPreparing(false)
    setFlash(false)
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
    setFrameIndex(0)
    let remaining = 3
    let preparation = true
    setPreparing(true)
    let taken = 0
    const completed: string[] = []
    setCountdown(remaining)
    const tick = () => {
      remaining -= 1
      if (remaining > 0) {
        setCountdown(remaining)
        timerRef.current = window.setTimeout(tick, 1000)
        return
      }
      if (preparation) {
        preparation = false
        setPreparing(false)
        remaining = 3
        setCountdown(remaining)
        timerRef.current = window.setTimeout(tick, 1000)
        return
      }
      try {
        const photo = capturePhoto(video, preview, mirrored)
        completed.push(photo)
        setPhotos([...completed])
        taken += 1
        setCountdown(0)
        setFlash(true)
        flashTimerRef.current = window.setTimeout(() => setFlash(false), 140)
        timerRef.current = window.setTimeout(() => {
          if (taken === 4) { cancel(); onComplete(completed); return }
          setFrameIndex(taken)
          remaining = 3
          setCountdown(remaining)
          timerRef.current = window.setTimeout(tick, 1000)
        }, 700)
      } catch {
        cancel()
        setError('촬영이 중단됐어요. 카메라와 프레임을 확인하고 다시 촬영해 주세요.')
      }
    }
    timerRef.current = window.setTimeout(tick, 1000)
  }

  useEffect(() => {
    function onVisibility() { if (document.hidden) cancel() }
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
      if (flashTimerRef.current !== null) window.clearTimeout(flashTimerRef.current)
    }
  }, [])

  return { photos, countdown, preparing, flash, frameIndex, error, start, cancel, capturing: countdown !== null }
}
