export type OnboardingOption = {
  readonly id: string
  readonly label: string
}

type OnboardingStepBase = {
  readonly id: string
  readonly title: string
  readonly description: string
}

export type OnboardingStep =
  | (OnboardingStepBase & { readonly kind: 'intro' })
  | (OnboardingStepBase & { readonly kind: 'text'; readonly placeholder: string; readonly maxLength: number })
  | (OnboardingStepBase & { readonly kind: 'single' | 'multi'; readonly options: readonly OnboardingOption[] })

/** text · single 단계의 답은 문자열, multi 단계의 답은 고른 option id 배열이다. */
export type OnboardingAnswer = string | readonly string[]

/** 단계 id → 답 */
export type OnboardingAnswers = Readonly<Record<string, OnboardingAnswer>>

export type OnboardingProfile = {
  readonly answers: OnboardingAnswers
  readonly completedAt: string
}
