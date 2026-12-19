import { ArrowLeft, ChevronRight } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link, Navigate, useSearchParams } from 'react-router'

import { Screen } from '@/components/ui'
import { useIsLoggedIn } from '@/stores/auth'
import { addCredits, useCredits } from '@/stores/credits'

import { creditPacks, defaultCreditPack } from './charge-data'
import { ChargeBalance } from './components/charge-balance'
import { ChargePayBar } from './components/charge-pay-bar'
import { ChargeTabs, type ChargeTab } from './components/charge-tabs'
import { GiftIcon } from './components/credit-pack-art'
import { CreditPackList } from './components/credit-pack-list'
import { FreeGift } from './components/free-gift'
import { PurchaseDialog } from './components/purchase-dialog'
import { flyCredits } from './fly-credits'

/** 크레딧 충전(시연용). 결제는 일어나지 않고, 누르면 고른 만큼 보유 크레딧이 늘어난다. */
export function ChargeScreen() {
  const isLoggedIn = useIsLoggedIn()
  const credits = useCredits()
  const balanceIconRef = useRef<HTMLSpanElement>(null)
  const payFlyersRef = useRef<HTMLSpanElement>(null)
  const [confirming, setConfirming] = useState(false)
  const [paying, setPaying] = useState(false)
  // 주소가 ?tab=free 면(홈의 이벤트 배너) 무료로 받기 탭부터 연다
  const [searchParams] = useSearchParams()
  const [tab, setTab] = useState<ChargeTab>(searchParams.get('tab') === 'free' ? '무료로 받기' : '일반 구매')
  const [pack, setPack] = useState(defaultCreditPack)
  const [charged, setCharged] = useState(0)

  if (!isLoggedIn) return <Navigate to="/my" replace />

  // 확인 창에서 구매하기를 누르면: 창을 닫고, 결제 버튼에서 양말이 보유 크레딧으로 날아가 닿을 때 충전한다
  function pay() {
    const amount = pack.credits + pack.bonus
    setConfirming(false)
    setPaying(true)
    flyCredits(
      payFlyersRef.current,
      balanceIconRef.current,
      () => {
        addCredits(amount)
        setCharged(amount)
      },
      () => setPaying(false),
    )
  }

  return (
    <Screen
      title="크레딧 충전"
      headerLeading={
        <Link
          to="/my"
          aria-label="내정보로 돌아가기"
          className="-ml-2 rounded-lg p-2 outline-none focus-visible:ring-2 focus-visible:ring-accent-ink"
        >
          <ArrowLeft aria-hidden className="size-5" />
        </Link>
      }
      footer={
        <ChargePayBar
          price={tab === '일반 구매' ? pack.price : null}
          disabled={paying}
          onPay={() => setConfirming(true)}
          flyersRef={payFlyersRef}
        />
      }
    >
      <ChargeBalance credits={credits} iconRef={balanceIconRef} />
      <p
        role="status"
        className={charged ? 'mt-3 rounded-[10px] border border-accent-ink/40 px-4 py-3 text-sm text-accent-ink' : 'sr-only'}
      >
        {charged > 0 && `${charged.toLocaleString('ko-KR')}개를 충전했어요.`}
      </p>
      <button
        type="button"
        onClick={() => setTab('무료로 받기')}
        className="mt-3 flex w-full items-center gap-3 rounded-[10px] bg-festive/15 px-4 py-3 text-left text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-accent-ink"
      >
        <GiftIcon className="size-7 shrink-0" />
        <span className="flex-1">크리스마스 선물이 기다리고 있어요</span>
        <ChevronRight aria-hidden className="size-5 text-ink-muted" />
      </button>
      <ChargeTabs value={tab} onChange={setTab} />
      {/* key 로 탭마다 새로 그려, 들어오는 쪽에서 스르륵 밀려 들어오게 한다(일반 구매는 왼쪽, 무료로 받기는 오른쪽) */}
      <div
        key={tab}
        className={`transition-[translate,opacity] duration-250 ease-out-strong starting:opacity-0 ${
          tab === '일반 구매' ? 'motion-safe:starting:-translate-x-4' : 'motion-safe:starting:translate-x-4'
        }`}
      >
        {tab === '일반 구매' ? (
          <>
            <h2 className="mt-6 mb-3 font-semibold">상품구성</h2>
            <CreditPackList packs={creditPacks} selectedId={pack.id} onSelect={setPack} />
          </>
        ) : (
          <FreeGift targetRef={balanceIconRef} />
        )}
      </div>
      {/* 탭 내용 상자(translate 가 걸린다) 밖에 둬야 프레임 전체를 덮는다 */}
      {confirming && (
        <PurchaseDialog
          pack={pack}
          tier={creditPacks.indexOf(pack)}
          onConfirm={pay}
          onClose={() => setConfirming(false)}
        />
      )}
    </Screen>
  )
}
