import { Link } from 'react-router'

import { archivePath } from '@/constants/routes'

import { useArchiveItems } from '../use-archive'
import { ArchiveThumb } from './archive-thumb'
import { SectionHeading } from './section-heading'

/** 미리보기에 놓는 칸 수. 더 있으면 마지막 칸에 남은 개수를 얹는다. */
const previewCount = 4

/** 내정보의 보관함 줄: 최근 것 몇 칸만 보여 주고, 누르면 보관함으로 간다. */
export function ArchivePreview() {
  const { items, loading, photoError, reload } = useArchiveItems()
  const rest = items.length - previewCount

  return (
    <section className="py-6">
      <SectionHeading title="보관함" to={archivePath} />
      {photoError && <button type="button" onClick={reload} className="text-ink-muted underline">네컷 다시 불러오기</button>}
      {loading ? (
        <p role="status" className="text-ink-muted">보관함을 불러오고 있어요.</p>
      ) : items.length === 0 ? (
        !photoError && <p className="text-ink-muted">아직 보관한 웹툰이나 네컷이 없어요.</p>
      ) : (
        // 제목이 같은 곳으로 가는 링크라, 이 격자는 누를 수만 있고 포커스 · 읽기에서는 뺀다
        <Link to={archivePath} tabIndex={-1} aria-hidden className="grid grid-cols-4 gap-0.5 overflow-hidden rounded-xl active:opacity-80">
          {items.slice(0, previewCount).map((item, index) => (
            <span key={item.id} className="relative aspect-square">
              <ArchiveThumb item={item} />
              {index === previewCount - 1 && rest > 0 && (
                <span className="absolute inset-0 flex items-center justify-center bg-canvas/70 font-semibold">+{rest}</span>
              )}
            </span>
          ))}
        </Link>
      )}
    </section>
  )
}
