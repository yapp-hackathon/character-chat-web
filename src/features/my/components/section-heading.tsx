import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router'

/** 구역 제목. to 를 주면 제목이 그 화면으로 가는 링크가 되고, 그때만 화살표가 붙는다. */
export function SectionHeading({ title, to }: { readonly title: string; readonly to?: string }) {
  return (
    <h2 className="mb-4 text-lg font-semibold">
      {to ? (
        <Link to={to} className="inline-flex items-center gap-1 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-accent-ink active:opacity-70">
          {title}
          <ChevronRight aria-hidden className="size-5 text-ink-muted" />
        </Link>
      ) : (
        title
      )}
    </h2>
  )
}
