import { useCallback, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'

import { Screen } from '@/components/ui'
import { me } from '@/data/me'
import { getOnboardingProfile, saveOnboardingProfile } from '@/data/onboarding-profile'
import type { OnboardingProfile } from '@/types/onboarding'

import { homeBanners } from './banner-data'
import { CharacterList } from './components/character-list'
import { HomeBanner } from './components/home-banner'
import { HomeFilterBar } from './components/home-filter-bar'
import { HomeSummary } from './components/home-summary'
import { PreferenceSheet } from './components/preference-sheet'
import { RecommendNote } from './components/recommend-note'
import { getHomeCharacters, homeCategories, homeLoadingMs, parseHomeFilter, toHomeSearchParams, type HomeFilter } from './home-data'

export function HomeScreen() {
  // 필터(추천 켬/끔 · 고른 카테고리들)는 주소에 둔다. 상세에서 뒤로 와도 그대로 남는다.
  const [searchParams, setSearchParams] = useSearchParams()
  const [profile, setProfile] = useState(getOnboardingProfile)
  const [sheetOpen, setSheetOpen] = useState(false)
  const closeSheet = useCallback(() => setSheetOpen(false), [])

  const filter = parseHomeFilter(searchParams)
  const characters = getHomeCharacters(filter, profile)
  const setFilter = (next: HomeFilter) => setSearchParams(toHomeSearchParams(next), { replace: true })

  // 가짜 로딩: 필터를 바꾸거나 취향을 적용할 때마다(= requestKey 가 바뀔 때마다) homeLoadingMs 동안 스켈레톤을 보여 준다.
  const [revision, setRevision] = useState(0)
  const requestKey = `${filter.recommended}:${filter.genreIds.join(',')}:${revision}`
  const [loadedKey, setLoadedKey] = useState<string | null>(null)
  useEffect(() => {
    const timer = window.setTimeout(() => setLoadedKey(requestKey), homeLoadingMs)
    return () => window.clearTimeout(timer)
  }, [requestKey])

  /** 카테고리를 고르거나 푼다. 여러 개를 같이 고를 수 있다. */
  function toggleCategory(categoryId: string) {
    const genreIds = filter.genreIds.includes(categoryId)
      ? filter.genreIds.filter(id => id !== categoryId)
      : [...filter.genreIds, categoryId]
    setFilter({ ...filter, genreIds })
  }

  /** 시트에서 고른 취향을 저장하고 추천을 다시 거른다. 성별과 온보딩을 마친 시각은 그대로 둔다. */
  function applyPreference(next: Pick<OnboardingProfile, 'preference' | 'genreIds' | 'tagIds'>) {
    const nextProfile: OnboardingProfile = {
      gender: profile?.gender ?? null,
      completedAt: profile?.completedAt ?? new Date().toISOString(),
      ...next,
    }
    saveOnboardingProfile(nextProfile)
    setProfile(nextProfile)
    setRevision(revision + 1)
    setSheetOpen(false)
  }

  return (
    <>
      <Screen title="홈">
        <HomeSummary nickname={me.nickname} credits={me.credits} />
        <HomeFilterBar
          recommended={filter.recommended}
          onToggleRecommended={() => setFilter({ ...filter, recommended: !filter.recommended })}
          categories={homeCategories}
          selectedIds={filter.genreIds}
          onToggleCategory={toggleCategory}
        />
        <HomeBanner banners={homeBanners} />
        <RecommendNote recommended={filter.recommended} onEdit={() => setSheetOpen(true)} />
        <CharacterList characters={characters} loading={loadedKey !== requestKey} />
      </Screen>
      {sheetOpen && <PreferenceSheet profile={profile} onApply={applyPreference} onClose={closeSheet} />}
    </>
  )
}
