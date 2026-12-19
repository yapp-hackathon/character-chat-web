import type { Keyword } from '@/types/keyword'

type CategoryTabsProps = {
  readonly tabs: readonly Keyword[]
  readonly selectedId: string
  readonly onSelect: (tabId: string) => void
}

/** 가로로 넘기는 탭 칩(추천 · 전체 · 장르). */
export function CategoryTabs({ tabs, selectedId, onSelect }: CategoryTabsProps) {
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
