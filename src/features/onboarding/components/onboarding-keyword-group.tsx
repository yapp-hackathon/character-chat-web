import type { OnboardingKeywordGroup as KeywordGroup } from '@/types/onboarding'

type OnboardingKeywordGroupProps = {
  readonly group: KeywordGroup
  readonly selectedIds: readonly string[]
  readonly onChange: (selectedIds: readonly string[]) => void
}

/** 키워드 묶음 하나: 이름, 고른 개수, 칩 목록. group.max 개를 채우면 나머지 칩은 눌리지 않는다. */
export function OnboardingKeywordGroup({ group, selectedIds, onChange }: OnboardingKeywordGroupProps) {
  const full = selectedIds.length >= group.max

  function toggle(optionId: string) {
    onChange(selectedIds.includes(optionId) ? selectedIds.filter(id => id !== optionId) : [...selectedIds, optionId])
  }

  return (
    <section>
      <div className="flex items-baseline justify-between">
        <h3 className="font-semibold">{group.label}</h3>
        <p className="text-xs text-ink-muted tabular-nums">
          최대 {group.max}개 선택 ({selectedIds.length}/{group.max})
        </p>
      </div>
      <div role="group" aria-label={group.label} className="mt-3 flex flex-wrap gap-2">
        {group.options.map(option => {
          const selected = selectedIds.includes(option.id)
          return (
            <button
              key={option.id}
              type="button"
              role="checkbox"
              aria-checked={selected}
              disabled={full && !selected}
              onClick={() => toggle(option.id)}
              className={`h-9 rounded-full border px-4 text-sm font-medium transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-accent-ink disabled:opacity-40 ${
                selected ? 'border-accent bg-accent text-on-accent' : 'border-line text-ink'
              }`}
            >
              {option.label}
            </button>
          )
        })}
      </div>
    </section>
  )
}
