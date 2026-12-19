import type { OnboardingProfile } from '@/types/onboarding'

/** 저장 형태가 바뀌면 끝의 버전을 올린다. 예전 값은 읽지 않게 되어 온보딩을 다시 거친다. */
const storageKey = 'character-chat:onboarding:v2'

/** localStorage 가 막힌 환경(비공개 탭 등)에서는 이번 방문 동안만 기억한다. */
let memoryProfile: OnboardingProfile | null = null

export function getOnboardingProfile(): OnboardingProfile | null {
  if (memoryProfile) return memoryProfile
  try {
    const raw = localStorage.getItem(storageKey)
    return raw ? (JSON.parse(raw) as OnboardingProfile) : null
  } catch {
    return null
  }
}

export function isOnboarded() {
  return getOnboardingProfile() !== null
}

/** 온보딩을 마칠 때 한 번 부른다. */
export function saveOnboardingProfile(profile: OnboardingProfile) {
  memoryProfile = profile
  try {
    localStorage.setItem(storageKey, JSON.stringify(profile))
  } catch {
    // 저장에 실패해도 memoryProfile 로 이번 방문은 이어진다.
  }
}
