import { useSyncExternalStore } from 'react'

import type { CharacterExpression } from '@/types/chat'

let current: CharacterExpression | null = null
const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

export function setStageExpression(next: CharacterExpression | null) {
  if (current === next) return
  current = next
  listeners.forEach(listener => listener())
}

export function useStageExpression() {
  return useSyncExternalStore(subscribe, () => current)
}
