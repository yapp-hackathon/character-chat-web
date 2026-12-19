import type { OnboardingStep } from '@/types/onboarding'

/**
 * 온보딩 단계. 순서가 곧 화면 순서다.
 * 문구와 선택지는 기획이 정해지기 전의 임시 값이다. 정해지면 이 파일만 고친다.
 */
export const onboardingSteps: readonly OnboardingStep[] = [
  {
    id: 'intro',
    kind: 'intro',
    title: '혼자 보내는 크리스마스,\n말 걸어 줄 누군가가 있어요',
    description: '마음이 가는 캐릭터를 골라 대화를 시작해 보세요.',
  },
  {
    id: 'nickname',
    kind: 'text',
    title: '뭐라고 불러 드릴까요?',
    description: '캐릭터가 이 이름으로 불러요.',
    placeholder: '닉네임',
    maxLength: 10,
  },
  {
    id: 'solo',
    kind: 'single',
    title: '솔로 인증',
    description: '지금 상태에 가장 가까운 것을 골라 주세요.',
    options: [
      { id: 'always', label: '쭉 솔로예요' },
      { id: 'recent', label: '얼마 전에 솔로가 됐어요' },
      { id: 'choice', label: '혼자가 편해서 솔로예요' },
    ],
  },
  {
    id: 'taste',
    kind: 'multi',
    title: '어떤 대화를 하고 싶나요?',
    description: '여러 개 골라도 돼요.',
    options: [
      { id: 'flutter', label: '설레는 대화' },
      { id: 'chat', label: '편한 수다' },
      { id: 'counsel', label: '고민 상담' },
      { id: 'play', label: '같이 놀기' },
    ],
  },
]
