import { useSyncExternalStore } from 'react'

import { me } from '@/data/me'

// 가짜 충전. 충전한 양만 localStorage 에 쌓고, 보유 크레딧은 me.credits 에 더해 돌려준다.
// API 가 생기면 이 파일 안쪽만 바꾸고, 화면은 계속 useCredits · addCredits 만 쓴다.
const KEY = 'credits:charged'
const GIFT_KEY = 'credits:gift-claimed'
const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener('storage', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', listener)
  }
}

function charged() {
  try {
    return Number(localStorage.getItem(KEY)) || 0
  } catch {
    return 0
  }
}

export function useCredits() {
  return useSyncExternalStore(subscribe, () => me.credits + charged())
}

export function addCredits(amount: number) {
  localStorage.setItem(KEY, String(charged() + amount))
  listeners.forEach(listener => listener())
}

/** 무료 선물을 이미 받았는지. */
export function useGiftClaimed() {
  return useSyncExternalStore(subscribe, () => localStorage.getItem(GIFT_KEY) === '1')
}

export function claimGift(amount: number) {
  localStorage.setItem(GIFT_KEY, '1')
  addCredits(amount)
}

/** 시연에서 선물 받기를 다시 보여 주려고 잠금만 푼다. 받은 크레딧은 그대로다. */
export function resetGift() {
  localStorage.removeItem(GIFT_KEY)
  listeners.forEach(listener => listener())
}
