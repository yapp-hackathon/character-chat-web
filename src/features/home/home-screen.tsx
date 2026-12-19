import { useCallback, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'

import { Screen } from '@/components/ui'
import { me } from '@/data/me'
import { getOnboardingProfile, saveOnboardingProfile } from '@/data/onboarding-profile'
import type { OnboardingProfile } from '@/types/onboarding'

import { CategoryTabs } from './components/category-tabs'
import { CharacterList } from './components/character-list'
import { HomeSummary } from './components/home-summary'
import { PreferenceSheet } from './components/preference-sheet'
import { RecommendNote } from './components/recommend-note'
import { getHomeCharacters, homeLoadingMs, homeTabs, recommendedTabId, resolveTabId } from './home-data'

export function HomeScreen() {
  // 고른 탭은 주소(?category=)에 둔다. 상세에서 뒤로 와도 그대로 남는다.
  const [searchParams, setSearchParams] = useSearchParams()
  const [profile, setProfile] = useState(getOnboardingProfile)
  const [sheetOpen, setSheetOpen] = useState(false)
  const closeSheet = useCallback(() => setSheetOpen(false), [])

  const tabId = resolveTabId(searchParams.get('category'))
  const characters = getHomeCharacters(tabId, profile)

  // 가짜 로딩: 탭을 바꾸거나 취향을 적용할 때마다(= requestKey 가 바뀔 때마다) homeLoadingMs 동안 스켈레톤을 보여 준다.
  const [revision, setRevision] = useState(0)
  const requestKey = `${tabId}:${revision}`
  const [loadedKey, setLoadedKey] = useState<string | null>(null)
  useEffect(() => {
    const timer = window.setTimeout(() => setLoadedKey(requestKey), homeLoadingMs)
    return () => window.clearTimeout(timer)
  }, [requestKey])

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
        <CategoryTabs
          tabs={homeTabs}
          selectedId={tabId}
          onSelect={id => setSearchParams(id === recommendedTabId ? {} : { category: id }, { replace: true })}
        />
        {tabId === recommendedTabId && <RecommendNote onEdit={() => setSheetOpen(true)} />}
        <CharacterList characters={characters} loading={loadedKey !== requestKey} />
      </Screen>
      {sheetOpen && <PreferenceSheet profile={profile} onApply={applyPreference} onClose={closeSheet} />}
    </>
  )
}
