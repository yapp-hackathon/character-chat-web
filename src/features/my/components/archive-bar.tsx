import { Trash2 } from 'lucide-react'

import { Button } from '@/components/ui'

type ArchiveBarProps = {
  /** 보는 중에 보여 줄 요약("웹툰 4개 · 네컷 5개"). */
  readonly summary: string
  /** 고르는 중이면 고른 개수, 보는 중이면 null. */
  readonly selectedCount: number | null
  readonly allSelected: boolean
  /** 휴지통을 눌러 삭제를 되묻는 중인지. */
  readonly confirming: boolean
  readonly onToggleAll: () => void
  readonly onAskDelete: () => void
  readonly onCancelDelete: () => void
  readonly onDelete: () => void
}

/**
 * 보관함 아래 막대. 보는 중에는 개수 요약, 고르는 중에는 전체 선택 · 고른 개수 · 휴지통(사진 앱의 아래 도구 막대),
 * 휴지통을 누르면 같은 자리에서 한 번 되묻는다.
 */
export function ArchiveBar(props: ArchiveBarProps) {
  const { summary, selectedCount, allSelected, confirming, onToggleAll, onAskDelete, onCancelDelete, onDelete } = props
  const textButton = 'rounded-lg px-1 py-2 text-sm font-semibold text-accent-ink outline-none focus-visible:ring-2 focus-visible:ring-accent-ink active:opacity-70'

  return (
    <div className="flex min-h-[calc(env(safe-area-inset-bottom)+64px)] shrink-0 items-center gap-3 border-t border-line px-5 pt-2 pb-[calc(env(safe-area-inset-bottom)+8px)]">
      {selectedCount === null ? (
        <p className="flex-1 text-center text-sm text-ink-muted">{summary}</p>
      ) : confirming ? (
        <>
          <p role="alert" className="flex-1 text-sm">
            <span className="font-semibold">{selectedCount}개를 삭제할까요?</span>
            <span className="block text-ink-muted">삭제하면 되돌릴 수 없어요.</span>
          </p>
          <Button onClick={onCancelDelete}>취소</Button>
          <Button variant="accent" onClick={onDelete}>
            삭제
          </Button>
        </>
      ) : (
        <>
          <button type="button" onClick={onToggleAll} className={textButton}>
            {allSelected ? '선택 해제' : '전체 선택'}
          </button>
          <p aria-live="polite" className="flex-1 text-center font-semibold">
            {selectedCount > 0 ? `${selectedCount}개 선택` : '항목 선택'}
          </p>
          <button
            type="button"
            aria-label="고른 항목 삭제"
            disabled={selectedCount === 0}
            onClick={onAskDelete}
            className="flex size-10 items-center justify-center rounded-lg text-accent-ink outline-none focus-visible:ring-2 focus-visible:ring-accent-ink active:opacity-70 disabled:text-ink-muted disabled:opacity-40"
          >
            <Trash2 aria-hidden className="size-5" />
          </button>
        </>
      )}
    </div>
  )
}
