import { ArrowLeft } from 'lucide-react'
import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router'

import { Screen } from '@/components/ui'
import { archivedPhotoPath, chatRoomPath, webtoonPath } from '@/constants/routes'
import { chatRooms } from '@/data/chat-rooms'
import { useIsLoggedIn } from '@/stores/auth'
import { toast } from '@/stores/toast'
import type { ArchiveKind } from '@/types/archive'

import { archiveKindLabels, deleteArchiveItems } from './archive-data'
import { ArchiveBar } from './components/archive-bar'
import { ArchiveEmptyState } from './components/archive-empty-state'
import { ArchiveGrid } from './components/archive-grid'
import { useArchiveItems } from './use-archive'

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
  const { roomId } = useParams()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const tab = params.get('tab')
  const filter: Filter = tab === 'photo' ? 'four-cut' : tab === 'webtoon' ? 'webtoon' : 'all'
  const { items, loading, photoError, reload } = useArchiveItems(roomId)
  const [deleting, setDeleting] = useState(false)
  // 고르는 중이면 고른 id 들, 보는 중이면 null.
  const [selected, setSelected] = useState<ReadonlySet<string> | null>(null)
  const [confirming, setConfirming] = useState(false)

  if (roomId && !chatRooms.some(room => room.id === roomId)) return <Navigate to="/chat" replace />
  if (!roomId && !isLoggedIn) return <Navigate to="/my" replace />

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

  async function remove() {
    if (!selected || deleting) return
    setDeleting(true)
    const removed = await deleteArchiveItems(shown.filter(item => selected.has(item.id)))
    toast.show(removed === selected.size ? `${removed}개를 삭제했어요.` : '삭제하지 못한 항목이 있어요.')
    reload()
    setDeleting(false)
    select(null)
  }

  return (
    <Screen
      title="보관함"
      headerLeading={
        <Link to={roomId ? chatRoomPath(roomId) : '/my'} aria-label={roomId ? '대화방으로 돌아가기' : '내정보로 돌아가기'} className="-ml-2 rounded-lg p-2 outline-none focus-visible:ring-2 focus-visible:ring-accent-ink">
          <ArrowLeft aria-hidden className="size-5" />
        </Link>
      }
      action={
        (shown.length > 0 || selected) && (
          <button
            disabled={deleting}
            type="button"
            onClick={() => select(selected ? null : new Set())}
            className="h-8 rounded-full bg-raised px-3.5 text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-accent-ink active:opacity-70"
          >
            {selected ? '취소' : '선택'}
          </button>
        )
      }
      footer={deleting ? <p role="status" className="p-5 text-center">삭제 중이에요.</p> : (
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
      )}
    >
      <div inert={deleting}>
        <div role="radiogroup" aria-label="종류" className="mb-4 flex gap-2">
          {filters.map(option => (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={filter === option.id}
              onClick={() => {
                const tab = option.id === 'four-cut' ? 'photo' : option.id
                setParams(tab === 'all' ? {} : { tab }, { replace: true })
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
        {photoError && (
          <p role="alert" className="mb-4 text-sm text-ink-muted">
            네컷을 불러오지 못했어요. <button type="button" onClick={reload} className="underline">다시 시도</button>
          </p>
        )}
        {loading ? (
          <p role="status" className="py-16 text-center text-ink-muted">보관함을 불러오고 있어요.</p>
        ) : shown.length === 0 ? (
          photoError && filter !== 'webtoon' ? null : roomId ? <ArchiveEmptyState filter={filter} roomId={roomId} /> :
          <p className="py-16 text-center text-ink-muted">아직 보관한 {filter === 'all' ? '웹툰이나 네컷이' : `${archiveKindLabels[filter]}이`} 없어요.</p>
        ) : (
          <ArchiveGrid
            items={shown}
            selected={selected}
            onToggle={toggle}
            onOpen={item => {
              const path = item.kind === 'webtoon' ? webtoonPath(item.id) : archivedPhotoPath(item.roomId, item.id)
              navigate(`${path}?from=${roomId ? 'archive' : 'my-archive'}`)
            }}
          />
        )}
      </div>
    </Screen>
  )
}
