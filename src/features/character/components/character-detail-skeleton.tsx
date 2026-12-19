/**
 * 상세를 불러오는 동안 보여 주는 빈 화면. 사진 칸 · 이름 블록 · 첫 구획 · 아래 버튼의 자리와 크기를 실제 화면과 맞춰서,
 * 내용이 도착해도 위치가 움직이지 않게 한다.
 */
export function CharacterDetailSkeleton() {
  return (
    <div aria-busy>
      <p role="status" className="sr-only">
        캐릭터 정보를 불러오는 중이에요.
      </p>
      <div aria-hidden className="animate-pulse motion-reduce:animate-none">
        <div className="relative -mx-5 aspect-square bg-raised">
          <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-surface to-transparent" />
        </div>
        <div className="relative -mt-14 pb-6">
          <span className="block h-9 w-24 rounded bg-raised" />
          <span className="mt-2 block h-6 w-3/4 rounded bg-raised" />
          <span className="mt-3 block h-5 w-20 rounded bg-raised" />
          <div className="mt-4 flex gap-2">
            <span className="h-7 w-16 rounded-full bg-raised" />
            <span className="h-7 w-14 rounded-full bg-raised" />
            <span className="h-7 w-16 rounded-full bg-raised" />
            <span className="h-7 w-14 rounded-full bg-raised" />
          </div>
        </div>
        <div className="border-t border-line py-6">
          <span className="block h-5 w-10 rounded bg-raised" />
          <span className="mt-3 block h-4 rounded bg-raised" />
          <span className="mt-2 block h-4 w-2/3 rounded bg-raised" />
        </div>
      </div>
      {/* StartChatBar 와 같은 자리 · 같은 높이의 빈 버튼. */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 z-20 bg-surface/80 px-5 pt-3 pb-[calc(env(safe-area-inset-bottom)+16px)] backdrop-blur">
        <span className="block h-13 animate-pulse rounded-2xl bg-raised motion-reduce:animate-none" />
      </div>
    </div>
  )
}
