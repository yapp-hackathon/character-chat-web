/** 웹뷰 프레임 옆 여백. 로고·캐릭터가 들어올 자리(자리표시). */
export function StageAside() {
  return (
    <aside className="hidden w-80 items-center justify-center lg:flex">
      <div className="flex size-56 items-center justify-center rounded-3xl border border-dashed border-neutral-300 text-sm font-semibold tracking-widest text-neutral-400">
        LOGO · CHARACTER
      </div>
    </aside>
  )
}
