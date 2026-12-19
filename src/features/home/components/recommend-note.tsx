type RecommendNoteProps = {
  readonly nickname: string
  /** 추천이 켜져 있는지. 꺼져 있으면 전체 목록이라는 안내만 보여 준다. */
  readonly recommended: boolean
  /** true 인 동안 문구 대신 빈 줄을 보여 준다(닉네임이 아직 오지 않았다). */
  readonly loading: boolean
  readonly onEdit: () => void
}

/**
 * 목록 바로 위의 안내 한 줄. 누구에게 맞춘 목록인지 닉네임으로 알려 주고, 추천이 켜져 있으면 "다시 고르기"로 취향을 다시 고르는 시트를 연다.
 * 추천을 꺼도 줄은 남겨서, 켜고 끌 때 목록이 위아래로 움직이지 않게 한다.
 */
export function RecommendNote({ nickname, recommended, loading, onEdit }: RecommendNoteProps) {
  if (loading) {
    return (
      <p aria-hidden className="animate-pulse pb-3 motion-reduce:animate-none">
        <span className="my-0.5 block h-4 w-48 rounded bg-raised" />
      </p>
    )
  }

  return (
    <p className="flex items-center justify-between gap-3 pb-3 text-sm text-ink-muted">
      <span>
        <span className="font-semibold text-ink">{nickname}</span>님{recommended ? ' 취향에 맞춘 추천이에요.' : '께 전체 캐릭터를 보여 드려요.'}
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
