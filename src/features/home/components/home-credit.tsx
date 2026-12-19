import { Gem } from 'lucide-react'

import { useCredits } from '@/stores/credits'

type HomeCreditProps = {
  /** true 인 동안 숫자 대신 같은 크기의 빈 알약을 보여 준다. */
  readonly loading: boolean
}

/** 홈 제목 줄 오른쪽에 놓는 보유 크레딧. 충전하거나 선물을 받으면 내정보와 같은 값으로 바뀐다. */
export function HomeCredit({ loading }: HomeCreditProps) {
  const credits = useCredits()

  if (loading) {
    return <span aria-hidden className="h-8 w-16 shrink-0 animate-pulse rounded-full bg-raised motion-reduce:animate-none" />
  }

  return (
    <p className="flex shrink-0 items-center gap-1.5 rounded-full bg-raised px-3 py-1.5 text-sm font-semibold">
      <Gem aria-hidden className="size-4 text-accent-ink" />
      <span className="sr-only">보유 크레딧</span>
      <span className="tabular-nums">{credits.toLocaleString('ko-KR')}</span>
    </p>
  )
}
