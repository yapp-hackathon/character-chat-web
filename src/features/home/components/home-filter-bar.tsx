import { Sparkles, X } from 'lucide-react'
import { useRef } from 'react'

import type { Keyword } from '@/types/keyword'

type HomeFilterBarProps = {
  readonly recommended: boolean
  readonly onToggleRecommended: () => void
  readonly categories: readonly Keyword[]
  readonly selectedIds: readonly string[]
  readonly onToggleCategory: (categoryId: string) => void
  /** 고른 카테고리를 한 번에 모두 푼다. */
  readonly onResetCategories: () => void
}

const chip =
  'flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-4 text-sm font-semibold whitespace-nowrap transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-accent-ink'

/**
 * 홈의 필터 줄: 추천 | 카테고리들.
 * 추천은 왼쪽에 고정된 켬/끔 하나이고, 구분선 오른쪽의 카테고리는 가로로 넘기며 여러 개를 고른다.
 * 둘을 구별하려고 추천은 채움(accent), 고른 카테고리는 테두리와 글자(accent-ink)로 표시한다.
 * 고른 카테고리는 줄 앞으로 모으고 그 앞에 "초기화"를 둔다. 뒤쪽 칩을 골라도 무엇을 골랐는지 화면 밖으로 사라지지 않는다.
 */
export function HomeFilterBar({
  recommended,
  onToggleRecommended,
  categories,
  selectedIds,
  onToggleCategory,
  onResetCategories,
}: HomeFilterBarProps) {
  const rowRef = useRef<HTMLDivElement>(null)
  const isSelected = (category: Keyword) => selectedIds.includes(category.id)
  const ordered = [...categories.filter(isSelected), ...categories.filter(category => !isSelected(category))]

  /** 고르거나 풀면 칩의 자리가 바뀌므로, 줄을 맨 앞으로 돌려 고른 칩들이 보이게 한다. */
  function toggle(categoryId: string) {
    onToggleCategory(categoryId)
    rowRef.current?.scrollTo({ left: 0, behavior: 'smooth' })
  }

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
        ref={rowRef}
        role="group"
        aria-label="카테고리 (여러 개 선택)"
        className="flex gap-2 overflow-x-auto py-3 pr-5 pl-0.5 [scrollbar-width:none]"
      >
        {selectedIds.length > 0 && (
          <button type="button" onClick={onResetCategories} className={`${chip} border-line pr-3 pl-2.5 text-ink`}>
            <X aria-hidden className="size-4" />
            초기화
          </button>
        )}
        {ordered.map(category => {
          const selected = isSelected(category)
          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={selected}
              onClick={() => toggle(category.id)}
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
