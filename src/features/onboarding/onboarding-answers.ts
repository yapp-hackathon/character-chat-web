import type { OnboardingAnswer, OnboardingStep } from '@/types/onboarding'

/** single · multi 단계의 답을 고른 option id 배열로 맞춘다. */
export function toSelectedIds(answer: OnboardingAnswer | undefined): readonly string[] {
  if (answer === undefined || answer === '') return []
  return typeof answer === 'string' ? [answer] : answer
}

/** 이 단계에서 다음으로 넘어가도 되는지. */
export function isStepAnswered(step: OnboardingStep, answer: OnboardingAnswer | undefined) {
  if (step.kind === 'intro') return true
  if (step.kind === 'text') return typeof answer === 'string' && answer.trim().length > 0
  return toSelectedIds(answer).length > 0
}
