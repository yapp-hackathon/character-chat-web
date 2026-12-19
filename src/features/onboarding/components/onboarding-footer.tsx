type OnboardingFooterProps = {
  readonly canGoBack: boolean
  readonly canGoNext: boolean
  readonly nextLabel: string
  readonly onBack: () => void
  /** 넘기면 "건너뛰기" 버튼이 보인다. */
  readonly onSkip?: () => void
}

const subButtonClass =
  'h-13 rounded-2xl border border-line px-4 font-semibold text-ink outline-none focus-visible:ring-2 focus-visible:ring-accent-ink'

/**
 * 프레임 하단에 붙는 이전 · 건너뛰기 · 다음 버튼. 다음 버튼은 submit 이라 감싸는 form 의 onSubmit 이 처리한다.
 * 높이가 --tab-bar-inset 보다 낮아 Screen 의 하단 여백 안에 들어간다.
 */
export function OnboardingFooter({ canGoBack, canGoNext, nextLabel, onBack, onSkip }: OnboardingFooterProps) {
  return (
    <div className="absolute inset-x-0 bottom-0 z-20 flex gap-2 bg-surface/80 px-5 pt-3 pb-[calc(env(safe-area-inset-bottom)+16px)] backdrop-blur">
      {canGoBack && (
        <button type="button" onClick={onBack} className={subButtonClass}>
          이전
        </button>
      )}
      {onSkip && (
        <button type="button" onClick={onSkip} className={subButtonClass}>
          건너뛰기
        </button>
      )}
      <button
        type="submit"
        disabled={!canGoNext}
        className="h-13 flex-1 rounded-2xl bg-accent font-semibold text-on-accent outline-none focus-visible:ring-2 focus-visible:ring-accent-ink disabled:bg-raised disabled:text-ink-muted"
      >
        {nextLabel}
      </button>
    </div>
  )
}
