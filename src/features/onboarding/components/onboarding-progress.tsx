type OnboardingProgressProps = {
  readonly current: number
  readonly total: number
}

/** 몇 번째 단계인지 보여 주는 막대. current 는 1부터 센다. 칸이 차고 빠질 때 GNB 렌즈와 같은 스프링으로 움직인다. */
export function OnboardingProgress({ current, total }: OnboardingProgressProps) {
  return (
    <div className="flex items-center gap-3 pt-1">
      <div aria-hidden className="flex flex-1 gap-1.5">
        {Array.from({ length: total }, (_, index) => (
          <span key={index} className="h-1 flex-1 overflow-hidden rounded-full bg-line">
            <span
              className={`block h-full origin-left rounded-full bg-accent transition-transform duration-600 ease-spring motion-reduce:transition-none ${
                index < current ? 'scale-x-100' : 'scale-x-0'
              }`}
            />
          </span>
        ))}
      </div>
      <p className="text-xs text-ink-muted tabular-nums">
        <span className="sr-only">진행 단계 </span>
        {current} / {total}
      </p>
    </div>
  )
}
