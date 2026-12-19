import { useSyncExternalStore } from 'react'

// 가짜 로그인 상태. API 가 생기면 이 파일 안쪽만 바꾸고, 화면은 계속 useIsLoggedIn · setLoggedIn 만 쓴다.
const KEY = 'auth:logged-in'
const listeners = new Set<() => void>()
let memoryLogin: boolean | null = null

function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener('storage', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', listener)
  }
}

export function useIsLoggedIn() {
  return useSyncExternalStore(subscribe, () => {
    if (memoryLogin !== null) return memoryLogin
    try {
      return localStorage.getItem(KEY) === '1'
    } catch {
      return false
    }
  })
}

export function setLoggedIn(loggedIn: boolean) {
  try {
    if (loggedIn) localStorage.setItem(KEY, '1')
    else localStorage.removeItem(KEY)
    memoryLogin = null
  } catch {
    // 저장소가 차단된 웹뷰에서는 현재 페이지를 열어 둔 동안만 기억한다.
    memoryLogin = loggedIn
  }
  listeners.forEach(listener => listener())
}
