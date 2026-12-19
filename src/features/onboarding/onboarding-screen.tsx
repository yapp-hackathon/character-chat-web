import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'

import { Screen } from '@/components/ui'
import { saveOnboardingProfile } from '@/data/onboarding-profile'
import type { OnboardingAnswers } from '@/types/onboarding'

import { OnboardingFooter } from './components/onboarding-footer'
import { OnboardingProgress } from './components/onboarding-progress'
import { OnboardingStepBody } from './components/onboarding-step-body'
import { clearStepAnswers, isStepAnswered, toOnboardingProfile } from './onboarding-answers'
import { onboardingSteps } from './onboarding-data'

export function OnboardingScreen() {
  const navigate = useNavigate()
  const [stepIndex, setStepIndex] = useState(0)
  const [answers, setAnswers] = useState<OnboardingAnswers>({})
  // 단계 내용이 밀려 들어오는 방향. "이전"으로 돌아갈 때만 왼쪽에서 들어온다.
  const [enterFrom, setEnterFrom] = useState<'left' | 'right'>('right')

  const step = onboardingSteps[stepIndex]
  const isLastStep = stepIndex === onboardingSteps.length - 1

  /** 다음 단계로 가거나, 마지막이면 결과를 저장하고 홈으로 간다. */
  function proceed(nextAnswers: OnboardingAnswers) {
    setAnswers(nextAnswers)
    if (!isLastStep) {
      setEnterFrom('right')
      setStepIndex(stepIndex + 1)
      return
    }
    saveOnboardingProfile(toOnboardingProfile(nextAnswers))
    // viewTransition: 온보딩에서 홈으로 넘어갈 때 두 화면이 겹쳐 바뀐다(지원하지 않는 브라우저에서는 바로 바뀐다).
    navigate('/', { replace: true, viewTransition: true })
  }

  function goBack() {
    setEnterFrom('left')
    setStepIndex(stepIndex - 1)
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    proceed(answers)
  }

  return (
    <Screen title="취향 고르기">
      <form onSubmit={handleSubmit}>
        <OnboardingProgress current={stepIndex + 1} total={onboardingSteps.length} />
        <OnboardingStepBody
          key={step.id}
          step={step}
          answers={answers}
          onAnswer={(key, answer) => setAnswers({ ...answers, [key]: answer })}
          enterFrom={enterFrom}
        />
        <OnboardingFooter
          canGoBack={stepIndex > 0}
          canGoNext={isStepAnswered(step, answers)}
          nextLabel={isLastStep ? '캐릭터 보러 가기' : '다음'}
          onBack={goBack}
          onSkip={step.skippable ? () => proceed(clearStepAnswers(step, answers)) : undefined}
        />
      </form>
    </Screen>
  )
}
