import { ChipGroup } from '@/components/ui'
import type { OnboardingAnswers, OnboardingStep } from '@/types/onboarding'

import { toSelectedIds } from '../onboarding-answers'
import { OnboardingChoiceList } from './onboarding-choice-list'

type OnboardingStepBodyProps = {
  readonly step: OnboardingStep
  readonly answers: OnboardingAnswers
  /** key 는 single 이면 단계 id, keywords 면 묶음 id 다. */
  readonly onAnswer: (key: string, answer: OnboardingAnswers[string]) => void
  /** 어느 쪽에서 밀려 들어오는지. 다음으로 갈 때는 오른쪽, 이전으로 갈 때는 왼쪽이다. */
  readonly enterFrom: 'left' | 'right'
}

/**
 * 단계 하나의 제목 · 설명과, 단계 종류(kind)에 맞는 입력.
 * 화면에 처음 그려질 때 enterFrom 쪽에서 밀려 들어온다(starting: 은 @starting-style, 곡선은 GNB 렌즈와 같은 ease-spring).
 * 단계가 바뀔 때마다 다시 움직이도록, 쓰는 쪽에서 key 로 단계 id 를 준다.
 */
export function OnboardingStepBody({ step, answers, onAnswer, enterFrom }: OnboardingStepBodyProps) {
  return (
    // 바깥 div: 밀려 들어오는 동안 가로 스크롤이 생기지 않게 화면 폭(좌우 여백 포함)에서 잘라 낸다.
    <div className="-mx-5 overflow-x-clip px-5">
      <section
        className={`pt-8 transition duration-600 ease-spring motion-reduce:transition-none starting:opacity-0 ${
          enterFrom === 'right' ? 'starting:translate-x-10' : 'starting:-translate-x-10'
        }`}
      >
        <h2 className="text-2xl leading-snug font-bold">{step.title}</h2>
        <p className="mt-3 text-ink-muted">{step.description}</p>
        <div className="mt-8">
          {step.kind === 'single' && (
            <OnboardingChoiceList
              label={step.title}
              options={step.options}
              selectedId={toSelectedIds(answers[step.id])[0]}
              onSelect={optionId => onAnswer(step.id, optionId)}
            />
          )}
          {step.kind === 'keywords' && (
            <div className="flex flex-col gap-8">
              {step.groups.map(group => (
                <ChipGroup
                  key={group.id}
                  label={group.label}
                  options={group.options}
                  max={group.max}
                  selectedIds={toSelectedIds(answers[group.id])}
                  onChange={selectedIds => onAnswer(group.id, selectedIds)}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
