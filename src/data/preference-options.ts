import type { CharacterPreference } from '@/types/onboarding'

type PreferenceOption = {
  readonly id: CharacterPreference
  readonly label: string
  readonly description: string
}

/** 어떤 상대와 대화하고 싶은지의 선택지. 온보딩 2단계와 홈의 "다시 고르기"가 같이 쓴다. 문구는 임시 값이다. */
export const preferenceOptions: readonly PreferenceOption[] = [
  { id: 'male', label: '남자 캐릭터', description: '남자 캐릭터를 추천해요.' },
  { id: 'female', label: '여자 캐릭터', description: '여자 캐릭터를 추천해요.' },
  { id: 'any', label: '상관없어요', description: '모든 캐릭터를 추천해요.' },
]
