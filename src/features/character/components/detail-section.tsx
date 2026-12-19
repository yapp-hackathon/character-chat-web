import type { ReactNode } from 'react'

type DetailSectionProps = {
  readonly title: string
  readonly children: ReactNode
}

/** 상세 본문의 한 구획: 위 구분선 · 작은 제목 · 내용. */
export function DetailSection({ title, children }: DetailSectionProps) {
  return (
    <section className="border-t border-line py-6">
      <h3 className="text-sm font-semibold text-ink-muted">{title}</h3>
      <div className="mt-3">{children}</div>
    </section>
  )
}
