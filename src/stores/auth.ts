import { useSyncExternalStore } from 'react'

// 가짜 로그인 상태. API 가 생기면 이 파일 안쪽만 바꾸고, 화면은 계속 useIsLoggedIn · setLoggedIn 만 쓴다.
const KEY = 'auth:logged-in'
const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener('storage', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', listener)
  }
}

export function useIsLoggedIn() {
  return useSyncExternalStore(subscribe, () => localStorage.getItem(KEY) === '1')
}

export function setLoggedIn(loggedIn: boolean) {
  if (loggedIn) localStorage.setItem(KEY, '1')
  else localStorage.removeItem(KEY)
  listeners.forEach(listener => listener())
}
