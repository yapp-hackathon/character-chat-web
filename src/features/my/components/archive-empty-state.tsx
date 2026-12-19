import { Archive, BookImage, Camera } from 'lucide-react'
import { Link } from 'react-router'

import { chatRoomPath, photoBoothPath } from '@/constants/routes'
import type { ArchiveFilter } from '@/types/archive'

type ArchiveEmptyStateProps = {
  readonly filter: ArchiveFilter
  readonly roomId: string
}

export function ArchiveEmptyState({ filter, roomId }: ArchiveEmptyStateProps) {
  const Icon = filter === 'four-cut' ? Camera : filter === 'webtoon' ? BookImage : Archive

  return (
    <section role="status" className="flex min-h-[45dvh] flex-col items-center justify-center px-5 py-10 text-center">
      <div className="flex size-20 items-center justify-center rounded-full bg-raised"><Icon aria-hidden className="size-8 text-ink-muted" /></div>
      <h2 className="mt-5 text-lg font-semibold">{filter === 'four-cut' ? '아직 촬영한 네컷이 없어요' : filter === 'webtoon' ? '아직 만든 웹툰이 없어요' : '아직 보관한 추억이 없어요'}</h2>
      <p className="mt-3 text-sm leading-6 text-ink-muted">{filter === 'four-cut' ? '캐릭터와 함께 네컷을 찍으면 여기에 모아드려요.' : filter === 'webtoon' ? '대화방 플러그인에서 웹툰을 만들면 여기에 모아드려요.' : '함께 찍은 네컷과 대화로 만든 웹툰을 여기서 다시 볼 수 있어요.'}</p>
      <div className="mt-6 flex w-full max-w-64 flex-col gap-3">
        {filter !== 'webtoon' && <Link to={photoBoothPath(roomId)} className="rounded-full bg-accent px-5 py-3 text-sm font-semibold text-on-accent focus-visible:outline-2 focus-visible:outline-accent-ink">네컷 찍으러 가기</Link>}
        {filter !== 'four-cut' && <Link to={chatRoomPath(roomId)} className={`rounded-full px-5 py-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-accent-ink ${filter === 'webtoon' ? 'bg-accent text-on-accent' : 'border border-line text-ink'}`}>웹툰 만들러 가기</Link>}
      </div>
    </section>
  )
}
