import { getCharacterTraits } from '@/data/character-traits'
import { characters } from '@/data/characters'
import { genres } from '@/data/keywords'
import type { Character } from '@/types/character'
import type { Keyword } from '@/types/keyword'
import type { OnboardingProfile } from '@/types/onboarding'

/** 온보딩에서 고른 취향에 맞춘 목록. 주소에 category 가 없을 때의 기본 탭이다. */
export const recommendedTabId = 'recommended'
export const allTabId = 'all'

/** 홈의 탭: 추천 · 전체 · 장르들. */
export const homeTabs: readonly Keyword[] = [
  { id: recommendedTabId, label: '추천' },
  { id: allTabId, label: '전체' },
  ...genres,
]

/** 주소의 category 값을 실제 탭 id 로 맞춘다. 없거나 모르는 값이면 추천이다. */
export function resolveTabId(value: string | null) {
  return homeTabs.find(tab => tab.id === value)?.id ?? recommendedTabId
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

export function getHomeCharacters(tabId: string, profile: OnboardingProfile | null): readonly Character[] {
  if (tabId === allTabId) return characters
  if (tabId === recommendedTabId) return getRecommendedCharacters(profile)
  return characters.filter(character => getCharacterTraits(character.id)?.genreIds.includes(tabId))
}

/**
 * 목록을 서버에서 불러오는 것처럼 보이게 하는 지연(ms). 지금은 API 가 없어 화면이 이 시간만큼 스켈레톤을 보여 준다.
 * API 가 생기면 이 값을 지우고 실제 요청의 대기 상태를 쓴다.
 */
export const homeLoadingMs = 700
