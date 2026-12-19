import type { RefObject } from 'react'

import { Button } from '@/components/ui'

import { useCountUp } from '../use-count-up'
import { CreditIcon } from './credit-icon'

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
        <p className="mt-1.5 flex items-center gap-1.5 text-2xl font-bold tracking-tight">
          <span ref={iconRef} className="flex">
            <CreditIcon className="size-6.5" />
          </span>
          {shown.toLocaleString('ko-KR')}개
        </p>
      </div>
      {/* shortcut: 내역 화면이 없어 눌러도 아무 일이 없다, 화면이 생기면 Link 로 바꾼다 */}
      <Button size="small">전체 내역</Button>
    </section>
  )
}
