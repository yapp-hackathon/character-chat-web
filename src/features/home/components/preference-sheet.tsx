import { X } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'

import { ChipGroup } from '@/components/ui'
import { keywordGroups } from '@/data/keywords'
import { preferenceOptions } from '@/data/preference-options'
import type { OnboardingProfile } from '@/types/onboarding'

type PreferenceSheetProps = {
  /** 지금 저장된 취향. 열릴 때의 선택 상태가 된다. */
  readonly profile: OnboardingProfile | null
  readonly onApply: (next: Pick<OnboardingProfile, 'preference' | 'genreIds' | 'tagIds'>) => void
  readonly onClose: () => void
}

/**
 * 홈에서 취향(상대 · 장르 · 성격)을 다시 고르는 바텀 시트. 프레임 기준 absolute 로 뜬다(fixed 금지).
 * 열릴 때 GNB 렌즈와 같은 ease-spring 으로 올라온다. 스프링이 살짝 지나칠 때 아래가 비지 않게 after: 로 받친다.
 */
export function PreferenceSheet({ profile, onApply, onClose }: PreferenceSheetProps) {
  const titleId = useId()
  const panelRef = useRef<HTMLDivElement>(null)
  const [preference, setPreference] = useState(profile?.preference ?? null)
  // 묶음 id(keywordGroups 의 'genres' · 'tags') → 고른 키워드 id 들
  const [selected, setSelected] = useState<Readonly<Record<string, readonly string[]>>>({
    genres: profile?.genreIds ?? [],
    tags: profile?.tagIds ?? [],
  })

  useEffect(() => {
    // preventScroll: 시트는 프레임 아래에서 올라오기 시작한다. 그대로 포커스를 주면 브라우저가 시트를 보여 주려고 프레임을 스크롤해 화면이 통째로 밀린다.
    panelRef.current?.focus({ preventScroll: true })
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [onClose])

  function reset() {
    setPreference(null)
    setSelected({ genres: [], tags: [] })
  }

  return (
    // overflow-clip: 올라오는 중인 시트와 아래 받침(after:)이 프레임의 스크롤 영역을 늘리지 않게 여기서 잘라 낸다.
    <div className="absolute inset-0 z-30 flex flex-col justify-end overflow-clip">
      <button
        type="button"
        aria-label="닫기"
        onClick={onClose}
        className="absolute inset-0 bg-canvas/70 transition-opacity duration-300 motion-reduce:transition-none starting:opacity-0"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="relative flex max-h-[85%] flex-col rounded-t-3xl bg-raised transition duration-600 ease-spring outline-none after:absolute after:inset-x-0 after:top-full after:h-10 after:bg-raised motion-reduce:transition-none starting:translate-y-full"
      >
        <header className="flex items-center justify-between px-5 pt-5 pb-3">
          <h2 id={titleId} className="text-lg font-bold">
            취향 다시 고르기
          </h2>
          <button
            type="button"
            aria-label="닫기"
            onClick={onClose}
            className="-mr-2 flex size-10 items-center justify-center rounded-full text-ink-muted outline-none focus-visible:ring-2 focus-visible:ring-accent-ink"
          >
            <X aria-hidden className="size-5" />
          </button>
        </header>
        <div className="flex flex-col gap-7 overflow-y-auto overscroll-contain px-5 pt-1 pb-5">
          <ChipGroup
            label="대화 상대"
            options={preferenceOptions}
            max={1}
            selectedIds={preference ? [preference] : []}
            onChange={ids => setPreference(preferenceOptions.find(option => option.id === ids[0])?.id ?? null)}
          />
          {keywordGroups.map(group => (
            <ChipGroup
              key={group.id}
              label={group.label}
              options={group.options}
              max={group.max}
              selectedIds={selected[group.id] ?? []}
              onChange={ids => setSelected({ ...selected, [group.id]: ids })}
            />
          ))}
        </div>
        <footer className="flex gap-2 border-t border-line px-5 pt-3 pb-[calc(env(safe-area-inset-bottom)+16px)]">
          <button
            type="button"
            onClick={reset}
            className="h-13 rounded-2xl border border-line px-4 font-semibold text-ink outline-none focus-visible:ring-2 focus-visible:ring-accent-ink"
          >
            초기화
          </button>
          <button
            type="button"
            onClick={() => onApply({ preference, genreIds: selected.genres ?? [], tagIds: selected.tags ?? [] })}
            className="h-13 flex-1 rounded-2xl bg-accent font-semibold text-on-accent outline-none focus-visible:ring-2 focus-visible:ring-accent-ink"
          >
            적용하기
          </button>
        </footer>
      </div>
    </div>
  )
}
