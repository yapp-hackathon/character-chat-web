const bow = 'M12 7c-1.5-3.5-5.5-3-4.6-.6.5 1.3 2.9 1.1 4.6.6Zm0 0c1.5-3.5 5.5-3 4.6-.6-.5 1.3-2.9 1.1-4.6.6Z'

/** 초록 상자에 빨간 리본을 맨 선물(직접 그린 것). 무료 크레딧 선물을 알리는 곳(충전 화면 · 홈 이벤트 배너)에 쓴다. */
export function GiftIcon({ className = 'size-5' }: { readonly className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className}>
      <path d={bow} className="fill-festive" />
      <rect x="4.5" y="10" width="15" height="11.5" rx="1.5" className="fill-festive-pine" />
      <rect x="3" y="6.8" width="18" height="4.4" rx="1.3" className="fill-festive-leaf" />
      <rect x="10.5" y="6.8" width="3" height="14.7" className="fill-festive" />
    </svg>
  )
}
