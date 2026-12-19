import type { CharacterDetail } from '@/types/character'

/** 소개글과 첫 인사. */
export function CharacterAbout({ detail }: { readonly detail: CharacterDetail }) {
  return (
    <div className="flex flex-col gap-6 border-t border-line pt-6">
      <section>
        <h3 className="text-sm font-semibold text-ink-muted">소개</h3>
        <p className="mt-2 leading-relaxed">{detail.intro}</p>
      </section>
      <section>
        <h3 className="text-sm font-semibold text-ink-muted">첫 인사</h3>
        <p className="mt-2 w-fit max-w-full rounded-2xl rounded-tl-sm bg-raised px-4 py-3 leading-relaxed">
          {detail.greeting}
        </p>
      </section>
    </div>
  )
}
