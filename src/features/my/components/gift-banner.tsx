import { ChevronRight } from 'lucide-react'

import { useGiftClaimed } from '@/stores/credits'

import { giftCredits } from '../charge-data'
import { GiftBow } from './credit-pack-art'

/**
 * 무료 선물 안내. 배너를 십자 리본으로 묶은 초록 선물 상자처럼 그렸고, 통째로 버튼이다(누르면 무료로 받기 탭을 연다).
 * 띠는 왼쪽 위에서 만나고 그 위에 매듭이 앉는다. 매듭은 가끔 흔들리고, 받은 뒤에는 멈춘다.
 */
export function GiftBanner({ onOpen }: { readonly onOpen: () => void }) {
  const claimed = useGiftClaimed()

  return (
    <button
      type="button"
      onClick={onOpen}
      className="relative mt-4 flex w-full items-center gap-3 rounded-[10px] bg-(--box) pt-9.5 pr-4 pb-3.5 pl-16 text-left outline-none transition-[scale] duration-150 ease-out-strong [--box:color-mix(in_srgb,var(--color-festive-pine)_45%,var(--color-surface))] focus-visible:ring-2 focus-visible:ring-accent-ink active:scale-[0.98] motion-reduce:transition-none"
    >
      <span aria-hidden className="absolute inset-x-0 top-3.75 h-2.5 bg-festive" />
      <span aria-hidden className="absolute inset-y-0 left-6.5 w-3 bg-festive" />
      {/* 매듭 둘레를 상자색으로 따 내, 같은 빨강인 띠 위에서도 모양이 읽히게 한다 */}
      <GiftBow
        className={`absolute top-0.5 left-0.5 w-15 origin-[50%_40%] [filter:drop-shadow(2px_0_0_var(--box))_drop-shadow(-2px_0_0_var(--box))_drop-shadow(0_2px_0_var(--box))_drop-shadow(0_-2px_0_var(--box))] ${
          claimed ? '' : 'motion-safe:animate-wiggle'
        }`}
      />
      <span className="flex-1">
        <span className="block text-sm font-semibold">
          {claimed ? '크리스마스 선물을 받았어요' : '크리스마스 선물이 도착했어요'}
        </span>
        <span className="mt-0.5 block text-xs text-ink/75">
          {claimed ? `크레딧 ${giftCredits}개가 충전됐어요` : `눌러서 크레딧 ${giftCredits}개 받기`}
        </span>
      </span>
      <ChevronRight aria-hidden className="size-4.5 shrink-0 text-ink/75" />
    </button>
  )
}
