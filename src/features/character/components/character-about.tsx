import type { CharacterDetail } from '@/types/character'

import { DetailSection } from './detail-section'

/** 소개글과 프로필 표(나이 · 직업 …). */
export function CharacterAbout({ detail }: { readonly detail: CharacterDetail }) {
  return (
    <>
      <DetailSection title="소개">
        <p className="leading-relaxed">{detail.intro}</p>
      </DetailSection>
      <DetailSection title="프로필">
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3">
          {detail.facts.map(fact => (
            <div key={fact.label} className="contents">
              <dt className="text-ink-muted">{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </DetailSection>
    </>
  )
}
