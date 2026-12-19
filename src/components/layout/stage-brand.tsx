/** 프레임 왼쪽 칸. 로고와 스토어 링크가 들어올 자리(자리표시). */
export function StageBrand() {
  return (
    <aside className="hidden items-center justify-center px-10 xl:flex">
      <div className="flex h-24 w-full max-w-60 items-center justify-center rounded-3xl border border-dashed border-line text-sm font-semibold tracking-widest text-ink-muted">
        LOGO
      </div>
    </aside>
  )
}
