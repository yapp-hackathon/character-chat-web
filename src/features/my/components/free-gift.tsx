import { useRef, useState, type RefObject } from 'react'

import { Button } from '@/components/ui'
import { claimGift, resetGift, useGiftClaimed } from '@/stores/credits'
import { toast } from '@/stores/toast'

import { giftCredits } from '../charge-data'
import { flyCredits } from '../fly-credits'
import { CreditFlyers } from './credit-flyers'
import { GiftIcon } from './credit-pack-art'

type FreeGiftProps = {
  /** 양말이 날아가 닿는 곳(보유 크레딧 옆 아이콘). */
  readonly targetRef: RefObject<HTMLElement | null>
}

/** 무료 선물(시연용). 받으면 양말이 보유 크레딧으로 날아가 충전되고, 한 번 받으면 버튼이 잠긴다. */
export function FreeGift({ targetRef }: FreeGiftProps) {
  const claimed = useGiftClaimed()
  const [flying, setFlying] = useState(false)
  const flyersRef = useRef<HTMLSpanElement>(null)

  function claim() {
    setFlying(true)
    flyCredits(
      flyersRef.current,
      targetRef.current,
      () => {
        claimGift(giftCredits)
        toast.show(`선물로 크레딧 ${giftCredits}개를 받았어요.`)
      },
      () => setFlying(false),
    )
  }

  return (
    <section className="flex flex-col items-center pt-10 pb-4 text-center">
      <span className="relative">
        <GiftIcon
          className={`size-16 transition-[scale,opacity] duration-250 ease-out-strong motion-reduce:transition-none ${
            claimed ? 'scale-90 opacity-40' : ''
          }`}
        />
        <CreditFlyers ref={flyersRef} />
      </span>
      <h2 className="mt-4 font-semibold">크리스마스 선물</h2>
      <p className="mt-1 text-sm text-ink-muted">
        {claimed ? '오늘 선물은 이미 받았어요.' : `크레딧 ${giftCredits}개를 무료로 받을 수 있어요.`}
      </p>
      <Button
        variant="accent"
        size="large"
        className="mt-6 w-full tracking-tight transition-[scale,opacity] duration-150 ease-out-strong active:scale-[0.97] disabled:opacity-40 motion-reduce:transition-none"
        disabled={claimed || flying}
        onClick={claim}
      >
        {claimed ? '받기 완료' : `${giftCredits}개 받기`}
      </Button>
      {claimed && (
        <button
          type="button"
          onClick={resetGift}
          className="mt-3 p-2 text-sm text-ink-muted underline underline-offset-4 outline-none focus-visible:text-accent-ink"
        >
          다시 받기 (시연용)
        </button>
      )}
    </section>
  )
}
