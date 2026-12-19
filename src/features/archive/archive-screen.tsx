import { ArrowLeft } from 'lucide-react'
import { Link, useParams, useSearchParams } from 'react-router'

import { Screen } from '@/components/ui'
import { chatRoomPath } from '@/constants/routes'
import { chatRooms } from '@/data/chat-rooms'
import { getCharacter } from '@/data/characters'

import { archiveFilters } from './archive-data'
import { ArchiveGrid } from './components/archive-grid'
import { ArchiveEmptyState } from './components/archive-empty-state'
import { useArchive } from '@/features/archive/hooks/use-archive'

export function ArchiveScreen() {
  const { roomId = '' } = useParams()
  const [params, setParams] = useSearchParams()
  const room = chatRooms.find(item => item.id === roomId)
  const name = room && getCharacter(room.characterId)?.name
  const filter = archiveFilters.find(item => item.id === params.get('tab'))?.id ?? 'all'
  const { items, loading, photoError, retry } = useArchive(roomId)
  const visible = items.filter(item => filter === 'all' || item.kind === filter)
  const backPath = room ? chatRoomPath(room.id) : '/chat'

  return (
    <Screen title="보관함" headerLeading={<Link to={backPath} aria-label={room ? '대화방으로 돌아가기' : '채팅 목록으로 돌아가기'} className="rounded-full p-2 focus-visible:outline-2 focus-visible:outline-accent-ink"><ArrowLeft aria-hidden className="size-5" /></Link>}>
      {!room ? <p className="py-16 text-center text-sm text-ink-muted">대화방을 찾을 수 없어요.</p> : (
        <>
          <p className="pt-3 text-sm text-ink-muted">{name}와 함께 만든 이야기와 사진</p>
          <div aria-label="보관함 종류" className="flex gap-2 py-5">
            {archiveFilters.map(option => (
              <button key={option.id} type="button" aria-pressed={filter === option.id} onClick={() => setParams({ tab: option.id }, { replace: true })} className={`rounded-full px-4 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-accent-ink ${filter === option.id ? 'bg-accent text-on-accent' : 'border border-line text-ink-muted'}`}>
                {option.label} {items.filter(item => option.id === 'all' || item.kind === option.id).length}
              </button>
            ))}
          </div>
          {photoError && <p role="alert" className="mb-4 text-sm text-ink-muted">네컷 보관함을 열지 못했어요. <button type="button" onClick={retry} className="underline">다시 시도</button></p>}
          {loading ? <p role="status" className="py-16 text-center text-sm text-ink-muted">보관함을 불러오고 있어요.</p> : visible.length ? <ArchiveGrid items={visible} /> : photoError && filter !== 'webtoon' ? null : <ArchiveEmptyState filter={filter} roomId={room.id} />}
        </>
      )}
    </Screen>
  )
}
