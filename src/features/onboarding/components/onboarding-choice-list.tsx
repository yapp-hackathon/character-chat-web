import { Check } from 'lucide-react'

import type { OnboardingOption } from '@/types/onboarding'

type OnboardingChoiceListProps = {
  readonly label: string
  readonly options: readonly OnboardingOption[]
  readonly selectedId: string | undefined
  readonly onSelect: (optionId: string) => void
}

/** 하나만 고르는 선택지 목록. 선택지에 description 이 있으면 이름 아래에 보여 준다. */
export function OnboardingChoiceList({ label, options, selectedId, onSelect }: OnboardingChoiceListProps) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-col gap-3">
      {options.map(option => {
        const selected = option.id === selectedId
        return (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onSelect(option.id)}
            className={`flex min-h-14 w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-accent-ink ${
              selected ? 'border-accent-ink bg-raised' : 'border-line'
            }`}
          >
            <span>
              <span className={`block font-medium ${selected ? 'text-accent-ink' : 'text-ink'}`}>{option.label}</span>
              {option.description && <span className="mt-0.5 block text-sm text-ink-muted">{option.description}</span>}
            </span>
            {selected && <Check aria-hidden className="size-5 shrink-0 text-accent-ink" />}
          </button>
        )
      })}
    </div>
  )
}
