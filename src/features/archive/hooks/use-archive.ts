import { useEffect, useState } from 'react'

import { getArchiveItems } from '@/features/archive/archive-data'
import type { ArchiveItem } from '@/types/archive'

export function useArchive(roomId: string) {
  const [state, setState] = useState<{ readonly roomId: string; readonly items: readonly ArchiveItem[]; readonly photoError: boolean } | null>(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false
    getArchiveItems(roomId).then(result => {
      if (!cancelled) setState({ roomId, ...result })
    })
    return () => { cancelled = true }
  }, [roomId, attempt])

  return {
    items: state?.roomId === roomId ? state.items : [],
    loading: state?.roomId !== roomId,
    photoError: state?.roomId === roomId && state.photoError,
    retry: () => setAttempt(current => current + 1),
  }
}
