import { ChevronRight } from 'lucide-react'
import type { RefObject } from 'react'

import { CreditIcon } from '@/components/ui'
import { toast } from '@/stores/toast'

import { useCountUp } from '../use-count-up'

type ChargeBalanceProps = {
  readonly credits: number
  /** 무료 선물의 양말이 날아와 닿는 자리라, 아이콘을 감싼 요소를 밖에서 잡는다. */
  readonly iconRef: RefObject<HTMLSpanElement | null>
}

/** 충전 화면 맨 위의 보유 크레딧 카드. */
export function ChargeBalance({ credits, iconRef }: ChargeBalanceProps) {
  // 세어 올라가는 동안 매 프레임 다시 그려지는 범위를 이 카드로 좁히려고 여기서 센다
  const shown = useCountUp(credits)

  return (
    <section className="flex items-center justify-between rounded-xl bg-raised p-4">
      <div>
        <p className="text-sm text-ink-muted">나의 크레딧</p>
        <p className="mt-1.5 flex items-center gap-1 text-2xl font-bold tracking-tight">
          <span ref={iconRef} className="flex">
            <CreditIcon className="size-6.5" />
          </span>
          {shown.toLocaleString('ko-KR')}개
        </p>
      </div>
      {/* shortcut: 내역 화면이 없어 알림만 띄운다, 화면이 생기면 Link 로 바꾼다 */}
      <button
        type="button"
        onClick={() => toast.show('전체 내역은 아직 준비 중이에요.')}
        className="-mr-1 flex items-center gap-0.5 rounded-lg p-1 text-sm text-ink-muted outline-none focus-visible:ring-2 focus-visible:ring-accent-ink active:opacity-70"
      >
        전체 내역
        <ChevronRight aria-hidden className="size-4" />
      </button>
    </section>
  )
}
