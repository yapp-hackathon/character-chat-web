type ChipGroupProps = {
  readonly label: string
  readonly options: readonly { readonly id: string; readonly label: string }[]
  /** 고를 수 있는 최대 개수. 1이면 하나만 고르는 묶음이 되어, 다른 칩을 누르면 선택이 옮겨 간다. */
  readonly max: number
  readonly selectedIds: readonly string[]
  readonly onChange: (selectedIds: readonly string[]) => void
}

/** 이름 · 고른 개수 · 칩 목록으로 된 선택 묶음. max 개를 채우면 나머지 칩은 눌리지 않는다. */
export function ChipGroup({ label, options, max, selectedIds, onChange }: ChipGroupProps) {
  const single = max === 1
  const full = !single && selectedIds.length >= max

  function toggle(optionId: string) {
    if (selectedIds.includes(optionId)) {
      onChange(selectedIds.filter(id => id !== optionId))
      return
    }
    onChange(single ? [optionId] : [...selectedIds, optionId])
  }

  return (
    <section>
      <div className="flex items-baseline justify-between">
        <h3 className="font-semibold">{label}</h3>
        {!single && (
          <p className="text-xs text-ink-muted tabular-nums">
            최대 {max}개 선택 ({selectedIds.length}/{max})
          </p>
        )}
      </div>
      <div role={single ? 'radiogroup' : 'group'} aria-label={label} className="mt-3 flex flex-wrap gap-2">
        {options.map(option => {
          const selected = selectedIds.includes(option.id)
          return (
            <button
              key={option.id}
              type="button"
              role={single ? 'radio' : 'checkbox'}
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
