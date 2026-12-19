/**
 * 프레임 오른쪽 칸. 전신 캐릭터가 바닥에 서 있는 자리(자리표시).
 * 그림이 준비되면 배경이 투명한 전신 이미지를 `src/assets/stage-character.webp` 로 넣고, 아래 상자를
 * `<img src={characterUrl} alt="" className="h-[88%] w-auto max-w-full object-contain object-bottom" />` 로 바꾼다.
 * 남의 캐릭터·남의 그림을 가져다 넣지 않는다.
 */
export function StageCharacter() {
  return (
    <aside className="hidden items-end justify-center px-8 xl:flex">
      <div className="flex aspect-[9/20] h-[88%] max-w-full items-center justify-center rounded-t-full border border-b-0 border-dashed border-line text-center text-sm font-semibold text-ink-muted">
        전신 캐릭터 자리
      </div>
    </aside>
  )
}
