/** 배너를 불러오는 동안 HomeBanner 자리에 놓는 빈 배너. 카드와 아래 점의 높이를 배너와 맞췄다. */
export function HomeBannerSkeleton() {
  return (
    <div aria-hidden className="animate-pulse pt-1 motion-reduce:animate-none">
      <div className="flex h-94.5 flex-col rounded-3xl bg-raised p-5">
        <span className="m-auto size-32 rounded-full bg-surface" />
        <span className="mb-2 h-4 w-20 rounded bg-surface" />
        <span className="h-6 w-3/4 rounded bg-surface" />
        <span className="mt-3 h-3.5 w-1/2 rounded bg-surface" />
      </div>
      <div className="h-6" />
    </div>
  )
}
