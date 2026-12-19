import { useSearchParams } from 'react-router'

import { Screen } from '@/components/ui'
import { me } from '@/data/me'

import { CategoryTabs } from './components/category-tabs'
import { CharacterCard } from './components/character-card'
import { HomeSummary } from './components/home-summary'
import { allCategoryId, getHomeCharacters, homeCategories, resolveCategoryId } from './home-data'

export function HomeScreen() {
  // 고른 카테고리는 주소(?category=)에 둔다. 상세에서 뒤로 와도 그대로 남는다.
  const [searchParams, setSearchParams] = useSearchParams()
  const categoryId = resolveCategoryId(searchParams.get('category'))
  const characters = getHomeCharacters(categoryId)

  return (
    <Screen title="홈">
      <HomeSummary nickname={me.nickname} credits={me.credits} />
      <CategoryTabs
        categories={homeCategories}
        selectedId={categoryId}
        onSelect={id => setSearchParams(id === allCategoryId ? {} : { category: id }, { replace: true })}
      />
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
