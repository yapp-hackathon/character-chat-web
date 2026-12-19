import { useCallback, useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'

import { CreditBadge } from '@/components/navigation/credit-badge'
import { BrandMark, Screen } from '@/components/ui'
import { getKeywordLabels } from '@/data/keywords'
import { me } from '@/data/me'
import { getOnboardingProfile, saveOnboardingProfile } from '@/data/onboarding-profile'
import type { OnboardingProfile } from '@/types/onboarding'

import { homeBanners } from './banner-data'
import { CharacterList } from './components/character-list'
import { HomeBanner } from './components/home-banner'
import { HomeBannerSkeleton } from './components/home-banner-skeleton'
import { HomeFilterBar } from './components/home-filter-bar'
import { PreferenceSheet } from './components/preference-sheet'
import { RecommendNote } from './components/recommend-note'
import { finishSplash, useHomeLoading } from './home-loading'
import { filterByGenre, getHomeCharacters, homeCategories, parseHomeFilter, toHomeSearchParams, type HomeFilter } from './home-data'

export function HomeScreen() {
  // 필터(추천 켬/끔 · 고른 카테고리들)는 주소에 둔다. 상세에서 뒤로 와도 그대로 남는다.
  const [searchParams, setSearchParams] = useSearchParams()
  const [profile, setProfile] = useState(getOnboardingProfile)
  const [sheetOpen, setSheetOpen] = useState(false)
  const closeSheet = useCallback(() => setSheetOpen(false), [])

  const filter = useMemo(() => parseHomeFilter(searchParams), [searchParams])
  const preference = filter.recommended ? profile : null
  const ranked = useMemo(() => getHomeCharacters(preference), [preference])
  const characters = useMemo(() => filterByGenre(ranked, filter.genreIds), [ranked, filter.genreIds])
  const setFilter = (next: HomeFilter) => setSearchParams(toHomeSearchParams(next), { replace: true })

  const pageLoading = useHomeLoading(characters)
  useEffect(() => {
    if (!pageLoading) finishSplash()
  }, [pageLoading])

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
    setSheetOpen(false)
  }

  return (
    <>
      <Screen
        title="목록"
        brand={
          <span className="flex items-center gap-1.5">
            <BrandMark className="size-[1.1em] text-accent-ink" />
            스르륵
          </span>
        }
        action={<CreditBadge loading={pageLoading} />}
      >
        <HomeFilterBar
          recommended={filter.recommended}
          onToggleRecommended={() => setFilter({ ...filter, recommended: !filter.recommended })}
          categories={homeCategories}
          selectedIds={filter.genreIds}
          onToggleCategory={toggleCategory}
          onResetCategories={() => setFilter({ ...filter, genreIds: [] })}
        />
        <div className="mb-2">
          {pageLoading ? <HomeBannerSkeleton /> : <HomeBanner banners={homeBanners} />}
        </div>
        <RecommendNote
          nickname={me.nickname} recommended={filter.recommended} loading={pageLoading}
          categoryLabels={getKeywordLabels(homeCategories, filter.genreIds)} count={pageLoading ? null : characters.length}
          onEdit={() => setSheetOpen(true)}
        />
        <CharacterList characters={characters} loading={pageLoading} />
      </Screen>
      {sheetOpen && <PreferenceSheet profile={profile} onApply={applyPreference} onClose={closeSheet} />}
    </>
  )
}
