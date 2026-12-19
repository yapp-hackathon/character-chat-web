type RecommendNoteProps = {
  /** 추천이 켜져 있는지. 꺼져 있으면 전체 목록이라는 안내만 보여 준다. */
  readonly recommended: boolean
  readonly onEdit: () => void
}

/**
 * 필터 줄 아래의 안내 한 줄. 추천이 켜져 있으면 "다시 고르기"로 취향을 다시 고르는 시트를 연다.
 * 추천을 꺼도 줄은 남겨서, 켜고 끌 때 목록이 위아래로 움직이지 않게 한다.
 */
export function RecommendNote({ recommended, onEdit }: RecommendNoteProps) {
  return (
    <p className="flex items-center justify-between gap-3 pb-3 text-sm text-ink-muted">
      {recommended ? '고른 취향에 맞춘 추천이에요.' : '전체 캐릭터를 보여 드려요.'}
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
