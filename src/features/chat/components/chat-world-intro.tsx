import type { ChatScenario } from '@/types/chat'

export function ChatWorldIntro({ scenario }: { readonly scenario: ChatScenario }) {
  return (
    <section aria-label="세계관 소개" className="mb-6 rounded-2xl border border-line bg-raised p-4">
      <p className="text-xs text-accent-ink">이야기의 시작</p>
      <h2 className="mt-2 text-base font-semibold">{scenario.worldTitle}</h2>
      <p className="mt-2 text-sm leading-6 text-ink-muted">{scenario.worldDescription}</p>
      <p className="mt-3 border-t border-line pt-3 text-xs leading-5 text-ink-muted">나의 역할 · {scenario.playerRole}</p>
    </section>
  )
}
