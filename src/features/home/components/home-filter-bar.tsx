import { RotateCcw } from 'lucide-react'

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

const control =
  'flex h-11 shrink-0 items-center justify-center rounded-full text-[15px] font-semibold tracking-tight whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-accent-ink focus-visible:ring-inset active:opacity-70'

// 터치 영역은 44px로 유지하고 선택한 항목만 32px 높이의 알약으로 채운다.
const chip = `${control} relative isolate px-3 text-ink-muted transition-colors duration-150 before:absolute before:inset-x-0 before:inset-y-1.5 before:-z-10 before:rounded-full before:bg-accent before:opacity-0 before:transition-opacity before:duration-150 hover:text-ink aria-pressed:text-on-accent aria-pressed:before:opacity-100 motion-reduce:transition-none motion-reduce:before:transition-none`

/** 추천과 초기화는 고정하고, 장르는 선택해도 누른 위치와 가로 스크롤을 유지한다. */
export function HomeFilterBar({
  recommended,
  onToggleRecommended,
  categories,
  selectedIds,
  onToggleCategory,
  onResetCategories,
}: HomeFilterBarProps) {
  return (
    <div className="-mt-1 -mr-5 mb-2 flex items-center">
      <button
        type="button"
        aria-pressed={recommended}
        onClick={onToggleRecommended}
        className={chip}
      >
        추천
      </button>
      <span aria-hidden className="ml-3 h-3.5 w-px shrink-0 bg-line" />
      <button
        type="button"
        aria-label="선택한 장르 초기화"
        title="선택한 장르 초기화"
        disabled={selectedIds.length === 0}
        onClick={onResetCategories}
        className={`${control} w-11 text-ink-muted transition-opacity duration-150 enabled:hover:text-ink disabled:opacity-35 motion-reduce:transition-none`}
      >
        <RotateCcw aria-hidden className="size-4" />
      </button>
      <div
        role="group"
        aria-label="카테고리 (여러 개 선택)"
        className="flex gap-1.5 overflow-x-auto overscroll-x-contain pr-6 pl-2 [mask-image:linear-gradient(to_right,transparent,currentColor_8px,currentColor_calc(100%_-_24px),transparent)]"
      >
        {categories.map(category => (
          <button
            key={category.id}
            type="button"
            aria-pressed={selectedIds.includes(category.id)}
            onClick={() => onToggleCategory(category.id)}
            className={chip}
          >
            {category.label}
          </button>
        ))}
      </div>
    </div>
  )
}
