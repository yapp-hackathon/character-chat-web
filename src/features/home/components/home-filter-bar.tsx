import { Sparkles } from 'lucide-react'

import type { Keyword } from '@/types/keyword'

type HomeFilterBarProps = {
  readonly recommended: boolean
  readonly onToggleRecommended: () => void
  readonly categories: readonly Keyword[]
  readonly selectedIds: readonly string[]
  readonly onToggleCategory: (categoryId: string) => void
}

const chip =
  'flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-4 text-sm font-semibold whitespace-nowrap transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-accent-ink'

/**
 * 홈의 필터 줄: 추천 | 카테고리들.
 * 추천은 왼쪽에 고정된 켬/끔 하나이고, 구분선 오른쪽의 카테고리는 가로로 넘기며 여러 개를 고른다.
 * 둘을 구별하려고 추천은 채움(accent), 고른 카테고리는 테두리와 글자(accent-ink)로 표시한다.
 */
export function HomeFilterBar({
  recommended,
  onToggleRecommended,
  categories,
  selectedIds,
  onToggleCategory,
}: HomeFilterBarProps) {
  return (
    <div className="-mx-5 flex items-center">
      <div className="flex shrink-0 items-center pl-5">
        <button
          type="button"
          aria-pressed={recommended}
          onClick={onToggleRecommended}
          className={`${chip} ${recommended ? 'border-accent bg-accent text-on-accent' : 'border-line text-ink-muted'}`}
        >
          <Sparkles aria-hidden className="size-4" />
          추천
        </button>
        <span aria-hidden className="mx-3 h-5 w-px bg-line" />
      </div>
      <div
        role="group"
        aria-label="카테고리 (여러 개 선택)"
        className="flex gap-2 overflow-x-auto py-3 pr-5 pl-0.5 [scrollbar-width:none]"
      >
        {categories.map(category => {
          const selected = selectedIds.includes(category.id)
          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={selected}
              onClick={() => onToggleCategory(category.id)}
              className={`${chip} ${selected ? 'border-accent-ink bg-raised text-accent-ink' : 'border-line text-ink-muted'}`}
            >
              {category.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
