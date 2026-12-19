import type { RefObject } from 'react'

import { Button } from '@/components/ui'

import { CreditFlyers } from './credit-flyers'

type ChargePayBarProps = {
  /** 결제 금액(원). 없으면 버튼 없이 안내 문구만 보인다(무료로 받기 탭). */
  readonly price: number | null
  readonly disabled: boolean
  readonly onPay: () => void
  /** 결제 뒤 이 버튼에서 양말이 날아가므로, 날아갈 양말 묶음을 밖에서 잡는다. */
  readonly flyersRef: RefObject<HTMLSpanElement | null>
}

/** 충전 화면 아래에 붙는 결제 버튼 줄. */
export function ChargePayBar({ price, disabled, onPay, flyersRef }: ChargePayBarProps) {
  return (
    <div className="shrink-0 border-t border-line px-5 pt-3 pb-[calc(env(safe-area-inset-bottom)+16px)]">
      {price !== null && (
        <span className="relative mb-2 block">
          <Button
            variant="accent"
            size="large"
            className="w-full tracking-tight transition-[scale,opacity] duration-150 ease-out-strong active:scale-[0.97] disabled:opacity-40 motion-reduce:transition-none"
            disabled={disabled}
            onClick={onPay}
          >
            {price.toLocaleString('ko-KR')}원 결제하기
          </Button>
          <CreditFlyers ref={flyersRef} />
        </span>
      )}
      <p className="text-center text-xs text-ink-muted">시연용 화면이에요. 실제 결제는 일어나지 않아요.</p>
    </div>
  )
}
