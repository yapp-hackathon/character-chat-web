import type { Keyword, KeywordGroup } from '@/types/keyword'

/**
 * 온보딩에서 고르고, 캐릭터에 붙이고, 홈에서 거르는 데 같이 쓰는 키워드.
 * 목록은 기획이 정해지기 전의 임시 값이다. id 는 character-traits.ts 가 가리키므로 바꿀 때 같이 고친다.
 */
export const genres: readonly Keyword[] = [
  { id: 'romance', label: '로맨스' },
  { id: 'daily', label: '일상' },
  { id: 'healing', label: '힐링' },
  { id: 'comedy', label: '코미디' },
  { id: 'mystery', label: '미스터리' },
  { id: 'fantasy', label: '판타지' },
  { id: 'office', label: '오피스' },
  { id: 'campus', label: '캠퍼스' },
  { id: 'travel', label: '여행' },
  { id: 'night', label: '새벽 감성' },
]

export const personalityTags: readonly Keyword[] = [
  { id: 'kind', label: '다정함' },
  { id: 'tsundere', label: '츤데레' },
  { id: 'blunt', label: '무뚝뚝' },
  { id: 'chatty', label: '수다쟁이' },
  { id: 'playful', label: '장난꾸러기' },
  { id: 'calm', label: '차분함' },
  { id: 'logical', label: '논리적' },
  { id: 'free', label: '자유로움' },
  { id: 'competitive', label: '승부욕' },
  { id: 'comfort', label: '위로' },
]

/**
 * id 배열을 화면에 보여 줄 이름으로 바꾼다. 모르는 id 는 건너뛴다.
 * 순서는 ids 를 따른다. 캐릭터 특성은 대표적인 것부터 적혀 있어서, 그 순서 그대로 보여 준다.
 */
export function getKeywordLabels(keywords: readonly Keyword[], ids: readonly string[]) {
  return ids.flatMap(id => keywords.find(keyword => keyword.id === id)?.label ?? [])
}

/**
 * 사용자가 취향으로 고르는 키워드 묶음. 온보딩 3단계와 홈의 "다시 고르기"가 같이 쓴다.
 * id 는 온보딩 답이 저장되는 자리 이름이기도 하다(features/onboarding/onboarding-data.ts 의 answerKeys).
 */
export const keywordGroups: readonly KeywordGroup[] = [
  { id: 'genres', label: '장르', max: 5, options: genres },
  { id: 'tags', label: '성격', max: 5, options: personalityTags },
]
