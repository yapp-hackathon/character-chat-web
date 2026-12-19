import { characters } from '@/data/characters'
import type { CharacterCategory } from '@/types/character'

/** 카테고리를 고르지 않은 상태. 모든 캐릭터를 보여 준다. */
export const allCategoryId = 'all'

/** 홈의 카테고리. 이름과 캐릭터 배정은 기획이 정해지기 전의 임시 값이다. 정해지면 이 파일만 고친다. */
export const homeCategories: readonly CharacterCategory[] = [
  { id: 'flutter', label: '설레는 대화', characterIds: ['luna', 'kai', 'dain'] },
  { id: 'chat', label: '편한 수다', characterIds: ['momo', 'rio', 'haru'] },
  { id: 'counsel', label: '고민 상담', characterIds: ['sera', 'dain', 'haru'] },
  { id: 'play', label: '같이 놀기', characterIds: ['jun', 'momo', 'sera'] },
]

/** 주소의 category 값을 실제 카테고리 id 로 맞춘다. 없거나 모르는 값이면 전체다. */
export function resolveCategoryId(value: string | null) {
  return homeCategories.some(category => category.id === value) ? (value as string) : allCategoryId
}

export function getHomeCharacters(categoryId: string) {
  const category = homeCategories.find(category => category.id === categoryId)
  return category ? characters.filter(character => category.characterIds.includes(character.id)) : characters
}
