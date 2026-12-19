import type { CharacterPreference, OnboardingAnswers, OnboardingProfile, OnboardingStep } from '@/types/onboarding'

import { answerKeys } from './onboarding-data'

/** 답 하나를 고른 option id 배열로 맞춘다. 아직 답하지 않았으면 빈 배열이다. */
export function toSelectedIds(answer: OnboardingAnswers[string] | undefined): readonly string[] {
  if (answer === undefined || answer === '') return []
  return typeof answer === 'string' ? [answer] : answer
}

/** 이 단계가 답을 담는 자리 이름들. single 은 단계 id, keywords 는 묶음 id 들이다. */
export function getAnswerKeys(step: OnboardingStep) {
  return step.kind === 'single' ? [step.id] : step.groups.map(group => group.id)
}

/** 이 단계에서 하나라도 골랐는지. "다음" 버튼을 켜는 기준이다. */
export function isStepAnswered(step: OnboardingStep, answers: OnboardingAnswers) {
  return getAnswerKeys(step).some(key => toSelectedIds(answers[key]).length > 0)
}

/** 이 단계의 답을 지운 새 answers. 건너뛸 때 쓴다. */
export function clearStepAnswers(step: OnboardingStep, answers: OnboardingAnswers): OnboardingAnswers {
  const cleared = getAnswerKeys(step)
  return Object.fromEntries(Object.entries(answers).filter(([key]) => !cleared.includes(key)))
}

const preferences: readonly CharacterPreference[] = ['female', 'male', 'any']

/** 화면의 답을 저장할 형태로 바꾼다. */
export function toOnboardingProfile(answers: OnboardingAnswers): OnboardingProfile {
  const preference = preferences.find(value => value === answers[answerKeys.preference])
  return {
    gender: toSelectedIds(answers[answerKeys.gender])[0] ?? null,
    preference: preference ?? null,
    genreIds: toSelectedIds(answers[answerKeys.genres]),
    tagIds: toSelectedIds(answers[answerKeys.tags]),
    completedAt: new Date().toISOString(),
  }
}
