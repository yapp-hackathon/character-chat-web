import { X } from 'lucide-react'
import { useEffect, useId, useRef } from 'react'

import { Button } from '@/components/ui'
import type { CreditPack } from '@/types/credit-pack'

import { CreditPackArt } from './credit-pack-art'

type PurchaseDialogProps = {
  readonly pack: CreditPack
  /** 상품 순서(0부터). 카드와 같은 그림을 보여 주는 데 쓴다. */
  readonly tier: number
  readonly onConfirm: () => void
  readonly onClose: () => void
}

/** 결제 전 확인 창. 화면 가운데에 떠 있는 모달이고, 프레임 기준 absolute 로 뜬다(fixed 금지). */
export function PurchaseDialog({ pack, tier, onConfirm, onClose }: PurchaseDialogProps) {
  const titleId = useId()
  const panelRef = useRef<HTMLDivElement>(null)
  const won = (value: number) => value.toLocaleString('ko-KR')

  useEffect(() => {
    panelRef.current?.focus({ preventScroll: true })
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [onClose])

  return (
    <div className="absolute inset-0 z-30 flex items-center justify-center p-6">
      <button
        type="button"
        aria-label="닫기"
        onClick={onClose}
        className="absolute inset-0 bg-canvas/70 transition-opacity duration-200 ease-out-strong motion-reduce:transition-none starting:opacity-0"
      />
      {/* 모달은 누른 곳에 매인 것이 아니라 가운데에서 그대로 커진다(0 이 아니라 0.95 에서 시작) */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="relative w-full max-w-80 rounded-[20px] bg-raised px-5 pt-8 pb-5 text-center shadow-2xl shadow-canvas/60 outline-none transition-[scale,opacity] duration-200 ease-out-strong [--cut:var(--color-raised)] motion-reduce:transition-[opacity] starting:scale-95 starting:opacity-0"
      >
        <button
          type="button"
          aria-label="닫기"
          onClick={onClose}
          className="absolute top-2 right-2 flex size-10 items-center justify-center rounded-lg text-ink-muted outline-none focus-visible:ring-2 focus-visible:ring-accent-ink"
        >
          <X aria-hidden className="size-5" />
        </button>
        <span className="mx-auto block w-fit">
          <CreditPackArt tier={tier} />
        </span>
        <h2 id={titleId} className="mt-4 text-lg font-bold">
          구매하시겠습니까?
        </h2>
        <p className="mt-1 text-sm text-ink-muted">결제하면 크레딧이 바로 충전돼요.</p>
        <dl className="mt-5 flex flex-col gap-2 rounded-xl bg-surface p-4 text-sm tracking-tight">
          <div className="flex justify-between">
            <dt className="text-ink-muted">크레딧</dt>
            <dd className="font-semibold">{won(pack.credits)}개</dd>
          </div>
          {pack.bonus > 0 && (
            <div className="flex justify-between">
              <dt className="text-ink-muted">보너스</dt>
              <dd className="font-semibold text-accent-ink">+{won(pack.bonus)}개</dd>
            </div>
          )}
          <div className="mt-1 flex justify-between border-t border-line pt-3">
            <dt className="text-ink-muted">결제 금액</dt>
            <dd className="font-semibold">{won(pack.price)}원</dd>
          </div>
        </dl>
        <div className="mt-5 flex gap-2">
          <Button size="large" className="flex-1" onClick={onClose}>
            취소
          </Button>
          <Button variant="accent" size="large" className="flex-1" onClick={onConfirm}>
            구매하기
          </Button>
        </div>
      </div>
    </div>
  )
}
