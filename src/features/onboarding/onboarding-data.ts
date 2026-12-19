import { genres, personalityTags } from '@/data/keywords'
import type { OnboardingStep } from '@/types/onboarding'

/**
 * 답이 저장되는 자리의 이름. 단계 id(single)와 묶음 id(keywords)가 이 값을 쓴다.
 * onboarding-answers.ts 의 toOnboardingProfile 이 같은 이름으로 읽는다.
 */
export const answerKeys = {
  gender: 'gender',
  preference: 'preference',
  genres: 'genres',
  tags: 'tags',
} as const

/**
 * 온보딩 단계. 순서가 곧 화면 순서다.
 * 문구와 선택지는 기획이 정해지기 전의 임시 값이다. 정해지면 이 파일(과 data/keywords.ts)만 고친다.
 */
export const onboardingSteps: readonly OnboardingStep[] = [
  {
    id: answerKeys.gender,
    kind: 'single',
    title: '성별을 선택해 주세요',
    description: '선택하지 않아도 괜찮아요.',
    skippable: false,
    options: [
      { id: 'female', label: '여자' },
      { id: 'male', label: '남자' },
      { id: 'none', label: '선택하지 않음' },
    ],
  },
  {
    id: answerKeys.preference,
    kind: 'single',
    title: '어떤 상대와 대화하고 싶나요?',
    description: '고른 쪽의 캐릭터를 홈에서 추천해요.',
    skippable: true,
    options: [
      { id: 'male', label: '남자 캐릭터', description: '남자 캐릭터를 추천해요.' },
      { id: 'female', label: '여자 캐릭터', description: '여자 캐릭터를 추천해요.' },
      { id: 'any', label: '상관없어요', description: '모든 캐릭터를 추천해요.' },
    ],
  },
  {
    id: 'keywords',
    kind: 'keywords',
    title: '키워드를 선택해 주세요',
    description: '고른 키워드에 맞는 캐릭터를 홈에서 추천해요.',
    skippable: true,
    groups: [
      { id: answerKeys.genres, label: '장르', max: 5, options: genres },
      { id: answerKeys.tags, label: '성격', max: 5, options: personalityTags },
    ],
  },
]
