import { useSearchParams } from 'react-router'

import { Screen } from '@/components/ui'
import { me } from '@/data/me'
import { getOnboardingProfile } from '@/data/onboarding-profile'

import { CategoryTabs } from './components/category-tabs'
import { CharacterCard } from './components/character-card'
import { HomeSummary } from './components/home-summary'
import { RecommendNote } from './components/recommend-note'
import { getHomeCharacters, homeTabs, recommendedTabId, resolveTabId } from './home-data'

export function HomeScreen() {
  // 고른 탭은 주소(?category=)에 둔다. 상세에서 뒤로 와도 그대로 남는다.
  const [searchParams, setSearchParams] = useSearchParams()
  const tabId = resolveTabId(searchParams.get('category'))
  const characters = getHomeCharacters(tabId, getOnboardingProfile())

  return (
    <Screen title="홈">
      <HomeSummary nickname={me.nickname} credits={me.credits} />
      <CategoryTabs
        tabs={homeTabs}
        selectedId={tabId}
        onSelect={id => setSearchParams(id === recommendedTabId ? {} : { category: id }, { replace: true })}
      />
      {tabId === recommendedTabId && <RecommendNote />}
      {characters.length > 0 ? (
        <ul className="grid grid-cols-2 gap-3">
          {characters.map(character => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </ul>
      ) : (
        <p className="py-16 text-center text-ink-muted">이 카테고리에는 아직 캐릭터가 없어요.</p>
      )}
    </Screen>
  )
}
