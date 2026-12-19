export type OnboardingOption = {
  readonly id: string
  readonly label: string
  readonly description?: string
}

/** 키워드 단계 안의 묶음 하나(장르 · 성격). max 개까지 고를 수 있다. */
export type OnboardingKeywordGroup = {
  readonly id: string
  readonly label: string
  readonly max: number
  readonly options: readonly OnboardingOption[]
}

type OnboardingStepBase = {
  readonly id: string
  readonly title: string
  readonly description: string
  /** true 면 답하지 않고 넘어갈 수 있다. */
  readonly skippable: boolean
}

export type OnboardingStep =
  /** 하나만 고른다. 답은 answers[step.id] 에 option id 로 들어간다. */
  | (OnboardingStepBase & { readonly kind: 'single'; readonly options: readonly OnboardingOption[] })
  /** 묶음마다 여러 개 고른다. 답은 answers[group.id] 에 option id 배열로 들어간다. */
  | (OnboardingStepBase & { readonly kind: 'keywords'; readonly groups: readonly OnboardingKeywordGroup[] })

/** 온보딩 화면이 진행 중에 들고 있는 답. single 은 문자열, 키워드 묶음은 배열이다. */
export type OnboardingAnswers = Readonly<Record<string, string | readonly string[]>>

/** 어떤 캐릭터와 대화하고 싶은지. 'any' 는 상관없음. */
export type CharacterPreference = 'female' | 'male' | 'any'

/** 온보딩을 마치면 저장되는 결과. 홈의 추천이 이 값을 읽는다. 건너뛴 항목은 null 이거나 빈 배열이다. */
export type OnboardingProfile = {
  readonly gender: string | null
  readonly preference: CharacterPreference | null
  readonly genreIds: readonly string[]
  readonly tagIds: readonly string[]
  readonly completedAt: string
}
