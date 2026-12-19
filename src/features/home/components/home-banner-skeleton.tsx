/** 배너를 불러오는 동안 HomeBanner 자리에 놓는 빈 배너. 카드와 아래 점의 높이를 배너와 맞췄다. */
export function HomeBannerSkeleton() {
  return (
    <div aria-hidden className="animate-pulse pt-1 motion-reduce:animate-none">
      <div className="flex aspect-[12/5] min-h-36 w-full flex-col justify-center gap-2 rounded-3xl bg-raised px-5">
        <span className="h-3 w-20 rounded bg-surface" />
        <span className="h-5 w-1/3 rounded bg-surface" />
        <span className="h-5 w-2/5 rounded bg-surface" />
        <span className="h-3 w-1/3 rounded bg-surface" />
      </div>
      <div className="h-6" />
    </div>
  )
}
