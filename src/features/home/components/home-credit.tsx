import { Gem } from 'lucide-react'

/** 홈 제목 줄 오른쪽에 놓는 보유 크레딧. */
export function HomeCredit({ credits }: { readonly credits: number }) {
  return (
    <p className="flex shrink-0 items-center gap-1.5 rounded-full bg-raised px-3 py-1.5 text-sm font-semibold">
      <Gem aria-hidden className="size-4 text-accent-ink" />
      <span className="sr-only">보유 크레딧</span>
      <span className="tabular-nums">{credits}</span>
    </p>
  )
}
