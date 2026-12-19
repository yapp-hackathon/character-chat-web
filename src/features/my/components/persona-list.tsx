import type { Persona } from '@/types/persona'

import { SectionHeading } from './section-heading'

export function PersonaList({ personas }: { readonly personas: readonly Persona[] }) {
  return (
    <section className="py-6">
      <SectionHeading title="대화 프로필" />
      <ul>
        {personas.map(persona => (
          <li key={persona.id} className="group flex items-center gap-4">
            <div aria-hidden className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-raised text-xl font-bold text-accent-ink">
              {persona.name.slice(0, 1)}
            </div>
            <div className="flex min-w-0 flex-1 items-center justify-between gap-3 border-line py-5 group-not-last:border-b">
              <div className="min-w-0">
                <p className="text-lg font-semibold">{persona.name}</p>
                <p className="truncate text-ink-muted">{persona.intro}</p>
              </div>
              {persona.isDefault && (
                <span className="shrink-0 rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-on-accent">사용 중</span>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
