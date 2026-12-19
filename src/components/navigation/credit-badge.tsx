import { Link } from 'react-router'

import { CreditIcon } from '@/components/ui'
import { chargePath } from '@/constants/routes'
import { useCredits } from '@/stores/credits'

type CreditBadgeProps = {
  /** true 인 동안 숫자 대신 같은 크기의 빈 칸을 보여 준다. */
  readonly loading?: boolean
}

/** 탭 화면(홈 · 채팅 · 내정보) 제목 줄 오른쪽에 놓는 보유 크레딧. 누르면 충전 화면으로 간다. */
export function CreditBadge({ loading = false }: CreditBadgeProps) {
  const amount = useCredits().toLocaleString('ko-KR')

  if (loading) {
    return <span aria-hidden className="h-8 w-16 shrink-0 animate-pulse rounded-full bg-raised motion-reduce:animate-none" />
  }

  return (
    // 지팡이 사탕 줄무늬는 테두리로만 두른다(2px). 안쪽은 어두운 알약이라 글자 대비가 그대로다.
    <Link
      to={chargePath}
      aria-label={`크레딧 ${amount}개, 충전하기`}
      className="flex h-8 shrink-0 rounded-full bg-[repeating-linear-gradient(135deg,var(--color-festive)_0_4px,var(--color-snow)_4px_8px)] p-0.5 text-sm font-bold tracking-tight outline-none transition-[scale] duration-150 ease-out focus-visible:ring-2 focus-visible:ring-accent-ink active:scale-95 motion-reduce:transition-none"
    >
      <span className="flex items-center gap-1 rounded-full bg-raised pr-2.5 pl-1.5">
        <CreditIcon className="size-5" />
        <span aria-hidden>{amount}</span>
      </span>
    </Link>
  )
}
