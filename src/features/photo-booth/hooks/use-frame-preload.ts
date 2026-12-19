import { useEffect, useState } from 'react'

import { getPhotoBoothFrames } from '@/features/photo-booth/photo-booth-data'

export function useFramePreload(characterId: string) {
  const [state, setState] = useState<{ readonly characterId: string; readonly error: boolean } | null>(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false
    Promise.all(getPhotoBoothFrames(characterId).map(frame => {
      const image = new Image()
      image.src = frame.imageSrc
      return image.decode()
    })).then(() => {
      if (!cancelled) setState({ characterId, error: false })
    }).catch(() => {
      if (!cancelled) setState({ characterId, error: true })
    })
    return () => { cancelled = true }
  }, [characterId, attempt])

  return {
    ready: state?.characterId === characterId && !state.error,
    error: state?.characterId === characterId && state.error,
    retry: () => { setState(null); setAttempt(current => current + 1) },
  }
}
