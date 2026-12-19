import type { CharacterCategory } from '@/types/character'

import { allCategoryId } from '../home-data'

type CategoryTabsProps = {
  readonly categories: readonly CharacterCategory[]
  readonly selectedId: string
  readonly onSelect: (categoryId: string) => void
}

/** 가로로 넘기는 카테고리 칩. 맨 앞에 "전체"가 붙는다. */
export function CategoryTabs({ categories, selectedId, onSelect }: CategoryTabsProps) {
  const tabs = [{ id: allCategoryId, label: '전체' }, ...categories]

  return (
    <div role="group" aria-label="카테고리" className="-mx-5 flex gap-2 overflow-x-auto px-5 py-3 [scrollbar-width:none]">
      {tabs.map(tab => (
        <button
          key={tab.id}
          type="button"
          aria-pressed={tab.id === selectedId}
          onClick={() => onSelect(tab.id)}
          className={`h-9 shrink-0 rounded-full border px-4 text-sm font-semibold whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-accent-ink ${
            tab.id === selectedId ? 'border-accent bg-accent text-on-accent' : 'border-line text-ink-muted'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}
