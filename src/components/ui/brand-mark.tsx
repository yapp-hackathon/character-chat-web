/** 스르륵의 ‘스’. 앞으로 기울인 첫 획 아래로 말풍선 꼬리가 이어진다. */
export function BrandMark({ className = 'size-4' }: { readonly className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 32 32" fill="currentColor" className={className}>
      <path d="M15 2h8c-.6 5.6 2.1 9.2 8.6 10.9l-3.3 5.9c-5.2-1.2-9.1-4.1-11-8.1C14.6 14.6 9.4 17.5 2 18.8l2.1-6.7C10.3 10.5 13.6 7.4 15 2Z" />
      <path d="M2.1 20.8h26.2l-1.9 5.8H12l-8.4 4.2L5 26.6H.2Z" />
    </svg>
  )
}
