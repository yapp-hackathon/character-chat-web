import type { CharacterTraits } from '@/types/character'

/**
 * 캐릭터별 성별 · 장르 · 성격. 추천과 필터의 기준이다.
 * 배정은 기획이 정해지기 전의 임시 값이다. genreIds · tagIds 는 keywords.ts 의 id 를 가리킨다.
 */
const characterTraits: readonly CharacterTraits[] = [
  { characterId: 'luna', gender: 'female', genreIds: ['romance', 'night', 'healing'], tagIds: ['calm', 'kind'] },
  { characterId: 'kai', gender: 'male', genreIds: ['romance', 'daily'], tagIds: ['blunt', 'tsundere', 'kind'] },
  { characterId: 'momo', gender: 'none', genreIds: ['daily', 'comedy', 'healing'], tagIds: ['chatty', 'playful'] },
  { characterId: 'sera', gender: 'female', genreIds: ['mystery', 'office'], tagIds: ['logical', 'calm'] },
  { characterId: 'dain', gender: 'male', genreIds: ['night', 'healing', 'romance'], tagIds: ['comfort', 'kind', 'calm'] },
  { characterId: 'rio', gender: 'male', genreIds: ['travel', 'daily', 'fantasy'], tagIds: ['free', 'chatty'] },
  { characterId: 'haru', gender: 'female', genreIds: ['healing', 'daily'], tagIds: ['kind', 'calm', 'comfort'] },
  { characterId: 'jun', gender: 'male', genreIds: ['comedy', 'campus'], tagIds: ['competitive', 'playful'] },
]

export function getCharacterTraits(characterId: string) {
  return characterTraits.find(traits => traits.characterId === characterId)
}
