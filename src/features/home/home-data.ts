import { isCharacterOpen } from '@/data/character-availability'
import { getCharacterTraits } from '@/data/character-traits'
import { characters } from '@/data/characters'
import { genres, getKeywordLabels } from '@/data/keywords'
import type { Character } from '@/types/character'
import type { OnboardingProfile } from '@/types/onboarding'

/** 홈 목록을 거르는 조건. 주소(?recommend= · ?category=)에 두어, 상세에서 뒤로 와도 그대로 남는다. */
export type HomeFilter = {
  /** true 면 온보딩 취향에 맞춘 목록에서, false 면 전체 캐릭터에서 고른다. 주소에 없으면 true 다. */
  readonly recommended: boolean
  /** 고른 카테고리(장르) id 들. 여러 개 고를 수 있고, 비어 있으면 카테고리로 거르지 않는다. */
  readonly genreIds: readonly string[]
}

/** 필터 줄에 놓는 카테고리. 지금은 장르 목록 그대로다. */
export const homeCategories = genres

/** 카드에 붙이는 장르 태그 수. 카드 폭에 한 줄로 들어가는 만큼이다. */
const cardTagCount = 2

/** 카드에 붙일 장르 태그(이름). 캐릭터에 적힌 순서대로 앞의 몇 개만 쓴다. */
export function getCardTags(characterId: string) {
  return getKeywordLabels(genres, getCharacterTraits(characterId)?.genreIds ?? []).slice(0, cardTagCount)
}

/** 주소를 필터로 읽는다. 모르는 카테고리 id 는 버리고, 순서는 homeCategories 순서로 맞춘다. */
export function parseHomeFilter(params: URLSearchParams): HomeFilter {
  const picked = (params.get('category') ?? '').split(',')
  return {
    recommended: params.get('recommend') !== 'off',
    genreIds: homeCategories.filter(category => picked.includes(category.id)).map(category => category.id),
  }
}

/** 필터를 주소에 쓸 값으로 바꾼다. 기본값(추천 켬 · 카테고리 없음)은 주소에 남기지 않는다. */
export function toHomeSearchParams(filter: HomeFilter) {
  const params: Record<string, string> = {}
  if (!filter.recommended) params.recommend = 'off'
  if (filter.genreIds.length > 0) params.category = filter.genreIds.join(',')
  return params
}

function countMatches(ids: readonly string[], pickedIds: readonly string[]) {
  return ids.filter(id => pickedIds.includes(id)).length
}

/**
 * 온보딩 결과에 맞는 캐릭터.
 * 1) 고른 상대 성별로 거른다('any' · 건너뜀이면 전부, 성별이 없는 캐릭터는 항상 남는다).
 * 2) 고른 장르 · 성격과 겹치는 캐릭터만 남기고, 많이 겹치는 순으로 놓는다.
 * 키워드를 고르지 않았거나 겹치는 캐릭터가 하나도 없으면 1)의 결과를 그대로 보여 준다.
 */
function getRecommendedCharacters(profile: OnboardingProfile | null): readonly Character[] {
  if (!profile) return characters

  const preference = profile.preference ?? 'any'
  const candidates = characters.filter(character => {
    const gender = getCharacterTraits(character.id)?.gender ?? 'none'
    return preference === 'any' || gender === 'none' || gender === preference
  })
  if (profile.genreIds.length + profile.tagIds.length === 0) return candidates

  const matched = candidates
    .map(character => {
      const traits = getCharacterTraits(character.id)
      const score = countMatches(traits?.genreIds ?? [], profile.genreIds) + countMatches(traits?.tagIds ?? [], profile.tagIds)
      return { character, score }
    })
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)

  return matched.length > 0 ? matched.map(item => item.character) : candidates
}

/**
 * 필터에 맞는 캐릭터.
 * 추천이 켜져 있으면 취향에 맞춘 목록에서, 꺼져 있으면 전체에서 시작해,
 * 카테고리를 골랐으면 그중 하나라도 가진 캐릭터만 남긴다(여러 개는 "또는"으로 묶인다).
 * 지금 대화할 수 있는 캐릭터는 취향과 맞지 않아도 추천에 넣고 맨 앞에 놓는다. 열린 캐릭터가 적은 동안 홈에서 대화할 상대가 사라지지 않게 하려는 것이다.
 */
export function getHomeCharacters(filter: HomeFilter, profile: OnboardingProfile | null): readonly Character[] {
  const open = characters.filter(character => isCharacterOpen(character.id))
  const rest = (filter.recommended ? getRecommendedCharacters(profile) : characters).filter(character => !isCharacterOpen(character.id))
  const base = [...open, ...rest]
  if (filter.genreIds.length === 0) return base
  return base.filter(character =>
    getCharacterTraits(character.id)?.genreIds.some(genreId => filter.genreIds.includes(genreId)),
  )
}
