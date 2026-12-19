import { useCallback, useState } from 'react'
import { useSearchParams } from 'react-router'

import { Screen } from '@/components/ui'
import { useFakeLoading } from '@/data/fake-loading'
import { getKeywordLabels } from '@/data/keywords'
import { me } from '@/data/me'
import { getOnboardingProfile, saveOnboardingProfile } from '@/data/onboarding-profile'
import type { OnboardingProfile } from '@/types/onboarding'

import { homeBanners } from './banner-data'
import { CharacterList } from './components/character-list'
import { HomeBanner } from './components/home-banner'
import { HomeBannerSkeleton } from './components/home-banner-skeleton'
import { HomeCredit } from './components/home-credit'
import { HomeFilterBar } from './components/home-filter-bar'
import { PreferenceSheet } from './components/preference-sheet'
import { RecommendNote } from './components/recommend-note'
import { getHomeCharacters, homeCategories, parseHomeFilter, toHomeSearchParams, type HomeFilter } from './home-data'

export function HomeScreen() {
  // 필터(추천 켬/끔 · 고른 카테고리들)는 주소에 둔다. 상세에서 뒤로 와도 그대로 남는다.
  const [searchParams, setSearchParams] = useSearchParams()
  const [profile, setProfile] = useState(getOnboardingProfile)
  const [sheetOpen, setSheetOpen] = useState(false)
  const closeSheet = useCallback(() => setSheetOpen(false), [])

  const filter = parseHomeFilter(searchParams)
  const characters = getHomeCharacters(filter, profile)
  const setFilter = (next: HomeFilter) => setSearchParams(toHomeSearchParams(next), { replace: true })

  // 가짜 로딩. 서버에서 올 값은 도착하기 전까지 스켈레톤으로 보여 준다.
  // 내 정보(크레딧 · 닉네임)와 배너는 홈에 들어올 때 한 번, 목록은 필터를 바꾸거나 취향을 적용할 때마다 다시 불러온다.
  const [revision, setRevision] = useState(0)
  const pageLoading = useFakeLoading('home')
  const listLoading = useFakeLoading(`${filter.recommended}:${filter.genreIds.join(',')}:${revision}`)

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
      <Screen title="홈" action={<HomeCredit credits={me.credits} loading={pageLoading} />}>
        <HomeFilterBar
          recommended={filter.recommended}
          onToggleRecommended={() => setFilter({ ...filter, recommended: !filter.recommended })}
          categories={homeCategories}
          selectedIds={filter.genreIds}
          onToggleCategory={toggleCategory}
          onResetCategories={() => setFilter({ ...filter, genreIds: [] })}
        />
        {pageLoading ? <HomeBannerSkeleton /> : <HomeBanner banners={homeBanners} />}
        <RecommendNote
          nickname={me.nickname} recommended={filter.recommended} loading={pageLoading}
          categoryLabels={getKeywordLabels(homeCategories, filter.genreIds)} count={listLoading ? null : characters.length}
          onEdit={() => setSheetOpen(true)}
        />
        <CharacterList characters={characters} loading={listLoading} />
      </Screen>
      {sheetOpen && <PreferenceSheet profile={profile} onApply={applyPreference} onClose={closeSheet} />}
    </>
  )
}
