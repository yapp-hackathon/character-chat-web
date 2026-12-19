import { Gem } from 'lucide-react'

type HomeSummaryProps = {
  readonly nickname: string
  readonly credits: number
}

/** 홈 맨 위의 인사말과 보유 크레딧. */
export function HomeSummary({ nickname, credits }: HomeSummaryProps) {
  return (
    <section className="flex items-center justify-between gap-3 py-2">
      <p className="text-ink-muted">
        <span className="font-semibold text-ink">{nickname}</span>님, 누구와 이야기할까요?
      </p>
      <p className="flex shrink-0 items-center gap-1.5 rounded-full bg-raised px-3 py-1.5 text-sm font-semibold">
        <Gem aria-hidden className="size-4 text-accent-ink" />
        <span className="sr-only">보유 크레딧</span>
        <span className="tabular-nums">{credits}</span>
      </p>
    </section>
  )
}
