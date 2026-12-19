import { Link } from 'react-router'

/** 추천 탭의 안내 한 줄. 취향을 다시 고르러 온보딩으로 갈 수 있다. */
export function RecommendNote() {
  return (
    <p className="flex items-center justify-between gap-3 pb-3 text-sm text-ink-muted">
      고른 취향에 맞춘 추천이에요.
      <Link
        to="/onboarding"
        className="shrink-0 rounded font-semibold text-accent-ink outline-none focus-visible:ring-2 focus-visible:ring-accent-ink"
      >
        다시 고르기
      </Link>
    </p>
  )
}
