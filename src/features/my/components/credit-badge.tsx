import { Plus } from 'lucide-react'
import { Link } from 'react-router'

import { CreditIcon } from '@/components/ui'
import { chargePath } from '@/constants/routes'

/** 보유 크레딧. 누르면 충전 화면으로 간다. */
export function CreditBadge({ credits }: { readonly credits: number }) {
  const amount = credits.toLocaleString('ko-KR')

  return (
    <Link
      to={chargePath}
      aria-label={`크레딧 ${amount}, 충전하기`}
      className="flex items-center gap-1.5 rounded-full bg-raised px-2 py-1.5 text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-accent-ink active:opacity-80"
    >
      <CreditIcon />
      <span aria-hidden className="tracking-tight">
        {amount}
      </span>
      <Plus aria-hidden className="size-4 text-ink-muted" />
    </Link>
  )
}
