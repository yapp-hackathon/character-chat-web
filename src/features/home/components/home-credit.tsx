import { Gem, Plus } from 'lucide-react'
import { Link } from 'react-router'

import { chargePath } from '@/constants/routes'
import { useCredits } from '@/stores/credits'

type HomeCreditProps = {
  /** true 인 동안 숫자 대신 같은 크기의 빈 알약을 보여 준다. */
  readonly loading: boolean
}

/**
 * 홈 제목 줄 오른쪽에 놓는 보유 크레딧. 누르면 충전 화면으로 간다(내정보의 크레딧 배지와 같은 동작).
 * 충전하거나 선물을 받으면 내정보와 같은 값으로 바뀐다.
 */
export function HomeCredit({ loading }: HomeCreditProps) {
  const credits = useCredits()
  const amount = credits.toLocaleString('ko-KR')

  if (loading) {
    return <span aria-hidden className="h-8 w-20 shrink-0 animate-pulse rounded-full bg-raised motion-reduce:animate-none" />
  }

  return (
    <Link
      to={chargePath}
      aria-label={`크레딧 ${amount}, 충전하기`}
      className="flex shrink-0 items-center gap-1.5 rounded-full bg-raised py-1.5 pr-2 pl-3 text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-accent-ink active:opacity-80"
    >
      <Gem aria-hidden className="size-4 text-accent-ink" />
      <span aria-hidden className="tabular-nums">
        {amount}
      </span>
      <Plus aria-hidden className="size-4 text-ink-muted" />
    </Link>
  )
}
