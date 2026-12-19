import { ArrowLeft } from 'lucide-react'
import { useState } from 'react'
import { Link, Navigate } from 'react-router'

import { Screen } from '@/components/ui'
import { useIsLoggedIn } from '@/stores/auth'
import { toast } from '@/stores/toast'
import type { ArchiveKind } from '@/types/archive'

import { archiveKindLabels } from './archive-data'
import { ArchiveBar } from './components/archive-bar'
import { ArchiveGrid } from './components/archive-grid'
import { deleteArchiveItems, useArchiveItems } from './use-archive'

const filters = [
  { id: 'all', label: '전체' },
  { id: 'webtoon', label: archiveKindLabels.webtoon },
  { id: 'four-cut', label: archiveKindLabels['four-cut'] },
] as const
type Filter = 'all' | ArchiveKind

/**
 * 보관함. 만든 웹툰과 네컷을 사진 앱처럼 격자로 모아 본다.
 * 오른쪽 위 "선택"을 누르면 고르는 중이 되고, 칸을 눌러 고른 뒤 아래 막대의 휴지통으로 지운다.
 */
export function ArchiveScreen() {
  const isLoggedIn = useIsLoggedIn()
  const items = useArchiveItems()
  const [filter, setFilter] = useState<Filter>('all')
  // 고르는 중이면 고른 id 들, 보는 중이면 null.
  const [selected, setSelected] = useState<ReadonlySet<string> | null>(null)
  const [confirming, setConfirming] = useState(false)

  if (!isLoggedIn) return <Navigate to="/my" replace />

  const shown = filter === 'all' ? items : items.filter(item => item.kind === filter)
  const count = (kind: ArchiveKind) => items.filter(item => item.kind === kind).length

  function select(next: ReadonlySet<string> | null) {
    setSelected(next)
    setConfirming(false)
  }

  function toggle(id: string) {
    const next = new Set(selected)
    if (!next.delete(id)) next.add(id)
    select(next)
  }

  function remove() {
    if (!selected) return
    deleteArchiveItems(selected)
    toast.show(`${selected.size}개를 삭제했어요.`)
    select(null)
  }

  return (
    <Screen
      title="보관함"
      headerLeading={
        <Link to="/my" aria-label="내정보로 돌아가기" className="-ml-2 rounded-lg p-2 outline-none focus-visible:ring-2 focus-visible:ring-accent-ink">
          <ArrowLeft aria-hidden className="size-5" />
        </Link>
      }
      action={
        (shown.length > 0 || selected) && (
          <button
            type="button"
            onClick={() => select(selected ? null : new Set())}
            className="h-8 rounded-full bg-raised px-3.5 text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-accent-ink active:opacity-70"
          >
            {selected ? '취소' : '선택'}
          </button>
        )
      }
      footer={
        <ArchiveBar
          summary={`${archiveKindLabels.webtoon} ${count('webtoon')}개 · ${archiveKindLabels['four-cut']} ${count('four-cut')}개`}
          selectedCount={selected ? selected.size : null}
          allSelected={shown.length > 0 && selected?.size === shown.length}
          confirming={confirming}
          onToggleAll={() => select(selected?.size === shown.length ? new Set() : new Set(shown.map(item => item.id)))}
          onAskDelete={() => setConfirming(true)}
          onCancelDelete={() => setConfirming(false)}
          onDelete={remove}
        />
      }
    >
      <div role="radiogroup" aria-label="종류" className="mb-4 flex gap-2">
        {filters.map(option => (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={filter === option.id}
            onClick={() => {
              setFilter(option.id)
              // 가려진 것이 고른 채로 남아 같이 지워지지 않게, 종류를 바꾸면 고른 것을 비운다
              select(selected && new Set())
            }}
            className={`h-8 rounded-full border px-3.5 text-sm font-medium transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-accent-ink ${
              filter === option.id ? 'border-accent bg-accent text-on-accent' : 'border-line text-ink'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
      {shown.length === 0 ? (
        <p className="py-16 text-center text-ink-muted">아직 보관한 {filter === 'all' ? '웹툰이나 네컷이' : `${archiveKindLabels[filter]}이`} 없어요.</p>
      ) : (
        <ArchiveGrid
          items={shown}
          selected={selected}
          onToggle={toggle}
          // shortcut: 크게 보는 화면이 없어 알림만 띄운다, 뷰어가 생기면 종류별 화면으로 보낸다
          onOpen={item => toast.show(`“${item.title}” 크게 보기는 아직 준비 중이에요.`)}
        />
      )}
    </Screen>
  )
}
