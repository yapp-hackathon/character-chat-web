import { useEffect, useState } from 'react'

import { getPhotoStrip } from '@/data/photo-strips'
import type { PhotoStrip } from '@/types/photo-booth'

export function useArchivedPhoto(photoId: string) {
  const [state, setState] = useState<{ readonly id: string; readonly photo?: PhotoStrip; readonly error: boolean } | null>(null)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    let cancelled = false
    getPhotoStrip(photoId).then(photo => {
      if (!cancelled) setState({ id: photoId, photo, error: false })
    }).catch(() => {
      if (!cancelled) setState({ id: photoId, error: true })
    })
    return () => { cancelled = true }
  }, [photoId, attempt])
  return {
    photo: state?.id === photoId ? state.photo : undefined,
    loading: state?.id !== photoId,
    error: state?.id === photoId && state.error,
    retry: () => setAttempt(current => current + 1),
  }
}
