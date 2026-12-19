/** 보유 크레딧. 아이콘은 반짝임이 새겨진 에메랄드 동전(직접 그린 것). */
export function CreditBadge({ credits }: { readonly credits: number }) {
  const amount = credits.toLocaleString('ko-KR')

  return (
    <span
      aria-label={`크레딧 ${amount}`}
      className="flex items-center gap-1.5 rounded-full bg-raised py-1.5 pr-3 pl-1.5 text-sm font-semibold"
    >
      <svg aria-hidden viewBox="0 0 24 24" className="size-6">
        <circle cx="12" cy="12" r="10.25" className="fill-accent stroke-accent-ink" strokeWidth="1.5" />
        <path
          d="M12 6.2c.7 3.3 1.7 4.9 5.8 5.8-4.1.9-5.1 2.5-5.8 5.8-.7-3.3-1.7-4.9-5.8-5.8 4.1-.9 5.1-2.5 5.8-5.8Z"
          className="fill-on-accent"
        />
      </svg>
      <span aria-hidden>{amount}</span>
    </span>
  )
}
