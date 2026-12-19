type RecommendNoteProps = {
  readonly nickname: string
  /** 추천이 켜져 있는지. */
  readonly recommended: boolean
  /** 고른 카테고리의 이름들. 비어 있으면 카테고리로 거르지 않은 것이다. */
  readonly categoryLabels: readonly string[]
  /** 지금 조건에 맞는 캐릭터 수. 목록을 불러오는 중이면 null 이고, 그동안은 수를 보여 주지 않는다. */
  readonly count: number | null
  /** true 인 동안 문구 대신 빈 줄을 보여 준다(닉네임이 아직 오지 않았다). */
  readonly loading: boolean
  readonly onEdit: () => void
}

/** 카테고리 이름은 이만큼만 적고 나머지는 "외 N개"로 줄인다. 한 줄을 넘기지 않으려는 것이다. */
const shownCategories = 2

/**
 * 목록 바로 위의 안내 한 줄. 지금 목록이 어떤 조건으로 걸러졌고 몇 명인지 알려 준다.
 * 추천이 켜져 있으면 "다시 고르기"로 취향을 다시 고르는 시트를 연다.
 * 추천을 꺼도 줄은 남겨서, 켜고 끌 때 목록이 위아래로 움직이지 않게 한다.
 */
export function RecommendNote({ nickname, recommended, categoryLabels, count, loading, onEdit }: RecommendNoteProps) {
  if (loading) {
    return (
      <p aria-hidden className="animate-pulse pb-3 motion-reduce:animate-none">
        <span className="my-0.5 block h-4 w-48 rounded bg-raised" />
      </p>
    )
  }

  const rest = categoryLabels.length - shownCategories
  const categoryText = categoryLabels.slice(0, shownCategories).join(' · ') + (rest > 0 ? ` 외 ${rest}개` : '')

  return (
    <p className="flex items-center gap-3 pb-3 text-sm text-ink-muted">
      <span className="flex min-w-0 flex-1 items-center gap-1.5">
        <span className="truncate">
          {recommended && (
            <>
              <span className="font-semibold text-ink">{nickname}</span>님 {categoryText ? '추천 중 ' : '취향에 맞춘 추천'}
            </>
          )}
          {categoryText || (recommended ? '' : '전체 캐릭터')}
        </span>
        {count !== null && <span className="shrink-0 font-semibold text-ink tabular-nums">{count}명</span>}
      </span>
      {recommended && (
        <button
          type="button"
          onClick={onEdit}
          className="shrink-0 rounded font-semibold text-accent-ink outline-none focus-visible:ring-2 focus-visible:ring-accent-ink"
        >
          다시 고르기
        </button>
      )}
    </p>
  )
}
