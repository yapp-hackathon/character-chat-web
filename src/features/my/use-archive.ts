import { useEffect, useState } from 'react'

import { getArchiveItems } from './archive-data'

type ArchiveResult = Awaited<ReturnType<typeof getArchiveItems>> & { readonly roomId?: string }

export function useArchiveItems(roomId?: string) {
  const [state, setState] = useState<ArchiveResult | null>(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false
    getArchiveItems(roomId).then(result => {
      if (!cancelled) setState({ roomId, ...result })
    })
    return () => { cancelled = true }
  }, [roomId, attempt])

  const current = state?.roomId === roomId ? state : null
  return {
    items: current?.items ?? [],
    loading: !current,
    photoError: current?.photoError ?? false,
    reload: () => {
      setState(null)
      setAttempt(value => value + 1)
    },
  }
}
