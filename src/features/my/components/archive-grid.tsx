import { Check } from 'lucide-react'

import type { ArchiveItem } from '@/types/archive'

import { archiveKindLabels } from '../archive-data'
import { ArchiveThumb } from './archive-thumb'

type ArchiveGridProps = {
  readonly items: readonly ArchiveItem[]
  /** 고르는 중이면 고른 id 들, 보는 중이면 null. */
  readonly selected: ReadonlySet<string> | null
  readonly onToggle: (id: string) => void
  readonly onOpen: (item: ArchiveItem) => void
}

/**
 * 사진 앱 식 격자: 세 칸, 가는 틈, 화면 좌우 끝까지. 고르는 중에는 칸을 누르면 오른쪽 아래에 체크가 붙고 칸이 옅게 밝아진다.
 */
export function ArchiveGrid({ items, selected, onToggle, onOpen }: ArchiveGridProps) {
  return (
    <ul className="-mx-5 grid grid-cols-3 gap-0.5">
      {items.map(item => {
        const checked = selected?.has(item.id) ?? false
        return (
          <li key={item.id}>
            <button
              type="button"
              aria-label={`${archiveKindLabels[item.kind]} ${item.title}, ${item.createdAt}`}
              aria-pressed={selected ? checked : undefined}
              onClick={() => (selected ? onToggle(item.id) : onOpen(item))}
              className="relative block aspect-square w-full outline-none focus-visible:z-1 focus-visible:ring-2 focus-visible:ring-accent-ink"
            >
              <ArchiveThumb item={item} />
              {checked && <span aria-hidden className="absolute inset-0 bg-ink/20" />}
              {selected &&
                (checked ? (
                  <span
                    aria-hidden
                    className="absolute right-1.5 bottom-1.5 flex size-6 items-center justify-center rounded-full bg-accent text-on-accent ring-2 ring-surface transition-[scale] duration-150 ease-out-strong motion-reduce:transition-none starting:scale-50"
                  >
                    <Check className="size-4" strokeWidth={3} />
                  </span>
                ) : (
                  <span aria-hidden className="absolute right-1.5 bottom-1.5 size-6 rounded-full border-2 border-ink/80 bg-canvas/30" />
                ))}
            </button>
          </li>
        )
      })}
    </ul>
  )
}
