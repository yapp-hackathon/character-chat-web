import type { OnboardingAnswers, OnboardingProfile } from '@/types/onboarding'

const storageKey = 'character-chat:onboarding'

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

/** 온보딩을 마칠 때 한 번 부른다. 문자열 답은 앞뒤 공백을 지워 저장한다. */
export function saveOnboardingProfile(answers: OnboardingAnswers) {
  const trimmed = Object.fromEntries(
    Object.entries(answers).map(([stepId, answer]) => [stepId, typeof answer === 'string' ? answer.trim() : answer]),
  )
  memoryProfile = { answers: trimmed, completedAt: new Date().toISOString() }
  try {
    localStorage.setItem(storageKey, JSON.stringify(memoryProfile))
  } catch {
    // 저장에 실패해도 memoryProfile 로 이번 방문은 이어진다.
  }
}
