/** 배너를 불러오는 동안 HomeBanner 자리에 놓는 빈 배너. 카드와 아래 점의 높이를 배너와 맞췄다. */
export function HomeBannerSkeleton() {
  return (
    <div aria-hidden className="animate-pulse pb-4 motion-reduce:animate-none">
      <div className="flex h-40 items-center gap-4 rounded-3xl bg-raised p-5">
        <div className="flex h-full flex-1 flex-col">
          <span className="h-3 w-20 rounded bg-surface" />
          <span className="mt-3 h-5 w-3/4 rounded bg-surface" />
          <span className="mt-auto h-3.5 w-1/2 rounded bg-surface" />
        </div>
        <span className="size-24 shrink-0 rounded-full bg-surface" />
      </div>
      <div className="mt-3 flex justify-center gap-1.5">
        <span className="h-1.5 w-4 rounded-full bg-line" />
        <span className="h-1.5 w-1.5 rounded-full bg-line" />
        <span className="h-1.5 w-1.5 rounded-full bg-line" />
      </div>
    </div>
  )
}
