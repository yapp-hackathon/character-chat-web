const chargeTabs = ['일반 구매', '무료로 받기'] as const

export type ChargeTab = (typeof chargeTabs)[number]

type ChargeTabsProps = {
  readonly value: ChargeTab
  readonly onChange: (tab: ChargeTab) => void
}

/** 충전 화면의 구매 방식 탭. 밑줄은 탭마다 따로 그리지 않고 하나를 옆으로 옮긴다. */
export function ChargeTabs({ value, onChange }: ChargeTabsProps) {
  return (
    <div role="tablist" className="relative mt-6 flex border-b border-line">
      {chargeTabs.map(tab => (
        <button
          key={tab}
          type="button"
          role="tab"
          aria-selected={tab === value}
          onClick={() => onChange(tab)}
          className={`flex-1 py-3 text-sm transition-colors duration-150 outline-none focus-visible:text-accent-ink ${
            tab === value ? 'font-semibold text-ink' : 'text-ink-muted'
          }`}
        >
          {tab}
        </button>
      ))}
      {/* shortcut: 탭이 둘이라 폭 1/2 · 한 칸 이동으로 고정했다, 탭이 늘면 폭과 이동량을 탭 수로 계산한다 */}
      <span
        aria-hidden
        className={`absolute -bottom-px left-0 h-0.5 w-1/2 bg-ink transition-[translate] duration-250 ease-in-out-strong motion-reduce:transition-none ${
          value === chargeTabs[1] ? 'translate-x-full' : ''
        }`}
      />
    </div>
  )
}
