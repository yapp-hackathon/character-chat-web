import type { OnboardingAnswer, OnboardingStep } from '@/types/onboarding'

import { toSelectedIds } from '../onboarding-answers'
import { OnboardingChoiceList } from './onboarding-choice-list'

type OnboardingStepBodyProps = {
  readonly step: OnboardingStep
  readonly answer: OnboardingAnswer | undefined
  readonly onAnswer: (answer: OnboardingAnswer) => void
}

/** 단계 하나의 제목 · 설명과, 단계 종류(kind)에 맞는 입력. */
export function OnboardingStepBody({ step, answer, onAnswer }: OnboardingStepBodyProps) {
  const text = typeof answer === 'string' ? answer : ''

  return (
    <section className="pt-8">
      <h2 className="text-2xl leading-snug font-bold whitespace-pre-line">{step.title}</h2>
      <p className="mt-3 text-ink-muted">{step.description}</p>
      <div className="mt-8">
        {step.kind === 'text' && (
          <>
            <input
              autoFocus
              aria-label={step.title}
              value={text}
              onChange={event => onAnswer(event.target.value)}
              placeholder={step.placeholder}
              maxLength={step.maxLength}
              enterKeyHint="next"
              autoComplete="off"
              className="h-14 w-full rounded-2xl border border-line bg-raised px-4 text-ink outline-none placeholder:text-ink-muted focus-visible:border-accent-ink"
            />
            <p className="mt-2 text-right text-xs text-ink-muted tabular-nums">
              {text.length} / {step.maxLength}
            </p>
          </>
        )}
        {(step.kind === 'single' || step.kind === 'multi') && (
          <OnboardingChoiceList
            label={step.title}
            options={step.options}
            multiple={step.kind === 'multi'}
            selectedIds={toSelectedIds(answer)}
            onChange={selectedIds => onAnswer(step.kind === 'multi' ? selectedIds : (selectedIds[0] ?? ''))}
          />
        )}
      </div>
    </section>
  )
}
