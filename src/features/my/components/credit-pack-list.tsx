import type { CreditPack } from '@/types/credit-pack'

import { CreditPackArt } from './credit-pack-art'

type CreditPackListProps = {
  readonly packs: readonly CreditPack[]
  readonly selectedId: string
  readonly onSelect: (pack: CreditPack) => void
}

/** 충전 상품 중 하나를 고르는 2열 카드 묶음. 카드 안은 그림 → 개수 → 가격 순으로 왼쪽에 맞춰 쌓는다. */
export function CreditPackList({ packs, selectedId, onSelect }: CreditPackListProps) {
  return (
    <div role="radiogroup" aria-label="상품구성" className="grid grid-cols-2 gap-3">
      {packs.map((pack, index) => {
        const selected = pack.id === selectedId
        return (
          <button
            key={pack.id}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onSelect(pack)}
            className={`relative rounded-xl border border-line p-4 text-left transition-[scale,background-color] duration-150 ease-out-strong outline-none focus-visible:ring-2 focus-visible:ring-accent-ink active:scale-[0.97] motion-reduce:transition-none ${
              selected ? 'bg-raised [--cut:var(--color-raised)]' : '[--cut:var(--color-surface)]'
            }`}
          >
            {/* 선택 표시는 worksout-kr-app 카드 캐러셀 방식: 테두리와 오른쪽 위 체크가 같이 떠오른다(크기만 줄였다). */}
            <span
              aria-hidden
              className={`pointer-events-none absolute -inset-px rounded-xl border border-accent-ink transition-opacity duration-150 ease-out-strong ${
                selected ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <svg
                viewBox="0 0 26 26"
                className={`absolute top-3 right-3 size-5 transition-[scale] duration-150 ease-out-strong motion-reduce:transition-none ${
                  selected ? '' : 'scale-90'
                }`}
              >
                <circle cx="13" cy="13" r="13" className="fill-accent" />
                <path
                  d="M7.5 13.1 11.3 17l7.2-8"
                  fill="none"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="stroke-on-accent"
                />
              </svg>
            </span>
            {pack.tag && (
              <span className="absolute -top-2.5 left-3.5 rounded-sm bg-accent px-1.5 text-[11px] leading-5 font-semibold text-on-accent">
                {pack.tag}
              </span>
            )}
            <CreditPackArt tier={index} />
            <span className="mt-3 flex items-baseline gap-1.5 tracking-tight">
              <span className="font-semibold">{pack.credits.toLocaleString('ko-KR')}개</span>
              {pack.bonus > 0 && (
                <span className="text-xs font-semibold text-accent-ink">+{pack.bonus.toLocaleString('ko-KR')}개</span>
              )}
            </span>
            <span className="mt-0.5 block text-sm tracking-tight text-ink-muted">
              {pack.price.toLocaleString('ko-KR')}원
            </span>
          </button>
        )
      })}
    </div>
  )
}
