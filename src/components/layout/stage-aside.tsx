/** 웹뷰 프레임 옆 여백. 로고·캐릭터가 들어올 자리(자리표시). */
export function StageAside() {
  return (
    <aside className="group hidden w-80 flex-col items-center justify-center lg:flex">
      <div id="chat-character-stage" className="empty:hidden" />
      <div className="flex size-56 items-center justify-center rounded-3xl border border-dashed border-line text-sm font-semibold tracking-widest text-ink-muted group-has-[figure]:hidden">
        LOGO · CHARACTER
      </div>
    </aside>
  )
}
