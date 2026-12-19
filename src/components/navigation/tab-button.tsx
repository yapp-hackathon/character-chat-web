import type { LucideIcon } from 'lucide-react'
import { Link } from 'react-router'

type TabButtonProps = {
  readonly href: string
  readonly label: string
  readonly icon: LucideIcon
  readonly selected: boolean
}

export function TabButton({ href, label, icon: Icon, selected }: TabButtonProps) {
  return (
    <Link
      to={href}
      role="tab"
      aria-selected={selected}
      className={`relative flex h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-full text-[11px] font-semibold outline-none select-none [-webkit-touch-callout:none] focus-visible:ring-2 focus-visible:ring-accent-ink [&_svg]:size-5 [&_svg]:shrink-0 ${
        selected ? 'text-on-accent [[data-glass-traveling]_&]:text-ink-muted' : 'text-ink-muted'
      }`}
    >
      {selected && (
        <span
          aria-hidden
          data-glass-highlight=""
          className="absolute inset-0 rounded-full bg-accent [[data-glass-moving]_&]:opacity-0"
        />
      )}
      <span className="relative z-20 flex">
        <Icon aria-hidden />
      </span>
      <span className="relative z-20">{label}</span>
    </Link>
  )
}
