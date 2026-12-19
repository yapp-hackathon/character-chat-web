import { useSyncExternalStore } from 'react'

type Toast = {
  readonly message: string
  readonly open: boolean
}

// 화면 어디서든 toast.show('…') 로 띄우는 알림 한 줄. 한 번에 하나만 보이고 3초 뒤에 닫힌다. 그리는 쪽은 components/ui/toaster.tsx.
let current: Toast = { message: '', open: false }
let timer: ReturnType<typeof setTimeout> | undefined
const listeners = new Set<() => void>()

function set(next: Toast) {
  current = next
  listeners.forEach(listener => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export const toast = {
  show(message: string) {
    clearTimeout(timer)
    set({ message, open: true })
    timer = setTimeout(toast.hide, 3000)
  },
  // 글자는 남겨 둔다. 사라지는 동안 알림이 비어 보이지 않게.
  hide() {
    clearTimeout(timer)
    if (current.open) set({ ...current, open: false })
  },
}

export function useToast() {
  return useSyncExternalStore(subscribe, () => current)
}
