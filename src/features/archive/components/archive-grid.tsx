import { BookImage } from 'lucide-react'
import { Link } from 'react-router'

import { archivedPhotoPath, webtoonPath } from '@/constants/routes'
import { formatArchiveDate } from '@/features/archive/archive-data'
import type { ArchiveItem } from '@/types/archive'

export function ArchiveGrid({ items }: { readonly items: readonly ArchiveItem[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3">
      {items.map(item => (
        <li key={`${item.kind}-${item.value.id}`}>
          <Link to={item.kind === 'photo' ? archivedPhotoPath(item.value.roomId, item.value.id) : `${webtoonPath(item.value.id)}?from=archive`} className="block overflow-hidden rounded-2xl border border-line bg-raised focus-visible:outline-2 focus-visible:outline-accent-ink">
            <div className="flex aspect-[3/4] items-center justify-center bg-canvas p-3">
              {item.kind === 'photo' ? <img src={item.value.imageUrl} alt="촬영한 네컷 미리보기" className="h-full w-full object-contain" /> : <BookImage aria-hidden className="size-12 text-ink-muted" />}
            </div>
            <div className="p-3">
              <p className="text-xs text-accent-ink">{item.kind === 'photo' ? '네컷' : '웹툰'}</p>
              <h2 className="mt-1 truncate text-sm font-semibold">{item.kind === 'photo' ? '함께한 네컷' : item.value.title}</h2>
              <p className="mt-2 text-xs text-ink-muted">{formatArchiveDate(item.value.createdAt)}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  )
}
