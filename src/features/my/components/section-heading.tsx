import { ChevronRight } from 'lucide-react'

export function SectionHeading({ title }: { readonly title: string }) {
  return (
    <h2 className="mb-4 flex items-center gap-1 text-lg font-semibold">
      {title}
      <ChevronRight aria-hidden className="size-5 text-ink-muted" />
    </h2>
  )
}
