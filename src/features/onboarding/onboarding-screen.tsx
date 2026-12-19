import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'

import { Screen } from '@/components/ui'
import type { OnboardingAnswers } from '@/types/onboarding'

import { OnboardingFooter } from './components/onboarding-footer'
import { OnboardingProgress } from './components/onboarding-progress'
import { OnboardingStepBody } from './components/onboarding-step-body'
import { isStepAnswered } from './onboarding-answers'
import { onboardingSteps } from './onboarding-data'
import { saveOnboardingProfile } from './onboarding-storage'

export function OnboardingScreen() {
  const navigate = useNavigate()
  const [stepIndex, setStepIndex] = useState(0)
  const [answers, setAnswers] = useState<OnboardingAnswers>({})

  const step = onboardingSteps[stepIndex]
  const isLastStep = stepIndex === onboardingSteps.length - 1

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!isLastStep) {
      setStepIndex(stepIndex + 1)
      return
    }
    saveOnboardingProfile(answers)
    navigate('/', { replace: true })
  }

  return (
    <Screen title="시작하기">
      <form onSubmit={handleSubmit}>
        <OnboardingProgress current={stepIndex + 1} total={onboardingSteps.length} />
        <OnboardingStepBody
          key={step.id}
          step={step}
          answer={answers[step.id]}
          onAnswer={answer => setAnswers({ ...answers, [step.id]: answer })}
        />
        <OnboardingFooter
          canGoBack={stepIndex > 0}
          canGoNext={isStepAnswered(step, answers[step.id])}
          nextLabel={isLastStep ? '시작하기' : '다음'}
          onBack={() => setStepIndex(stepIndex - 1)}
        />
      </form>
    </Screen>
  )
}
