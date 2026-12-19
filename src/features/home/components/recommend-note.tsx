/** 추천 탭의 안내 한 줄. "다시 고르기"를 누르면 취향을 다시 고르는 시트가 열린다. */
export function RecommendNote({ onEdit }: { readonly onEdit: () => void }) {
  return (
    <p className="flex items-center justify-between gap-3 pb-3 text-sm text-ink-muted">
      고른 취향에 맞춘 추천이에요.
      <button
        type="button"
        onClick={onEdit}
        className="shrink-0 rounded font-semibold text-accent-ink outline-none focus-visible:ring-2 focus-visible:ring-accent-ink"
      >
        다시 고르기
      </button>
    </p>
  )
}
