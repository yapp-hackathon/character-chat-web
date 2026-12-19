import { Check } from 'lucide-react'

import type { OnboardingOption } from '@/types/onboarding'

type OnboardingChoiceListProps = {
  readonly label: string
  readonly options: readonly OnboardingOption[]
  readonly multiple: boolean
  readonly selectedIds: readonly string[]
  readonly onChange: (selectedIds: readonly string[]) => void
}

/** 하나만(single) 또는 여러 개(multi) 고르는 선택지 목록. */
export function OnboardingChoiceList({ label, options, multiple, selectedIds, onChange }: OnboardingChoiceListProps) {
  function select(id: string) {
    if (!multiple) return onChange([id])
    onChange(selectedIds.includes(id) ? selectedIds.filter(selectedId => selectedId !== id) : [...selectedIds, id])
  }

  return (
    <div role={multiple ? 'group' : 'radiogroup'} aria-label={label} className="flex flex-col gap-3">
      {options.map(option => {
        const selected = selectedIds.includes(option.id)
        return (
          <button
            key={option.id}
            type="button"
            role={multiple ? 'checkbox' : 'radio'}
            aria-checked={selected}
            onClick={() => select(option.id)}
            className={`flex h-14 w-full items-center justify-between rounded-2xl border px-4 text-left font-medium outline-none focus-visible:ring-2 focus-visible:ring-accent-ink ${
              selected ? 'border-accent-ink bg-raised text-accent-ink' : 'border-line text-ink'
            }`}
          >
            {option.label}
            {selected && <Check aria-hidden className="size-5" />}
          </button>
        )
      })}
    </div>
  )
}
