/** 목록을 불러오는 동안 CharacterCard 자리에 놓는 빈 카드. 아바타 · 이름 · 소개 두 줄의 크기를 카드와 맞췄다. */
export function CharacterCardSkeleton() {
  return (
    <li className="flex flex-col gap-3 rounded-2xl border border-line p-4">
      <span className="size-12 rounded-full bg-raised" />
      <div>
        <span className="my-1 block h-4 w-16 rounded bg-raised" />
        <span className="mt-2 mb-1 block h-3 rounded bg-raised" />
        <span className="mt-1 mb-1 block h-3 w-2/3 rounded bg-raised" />
      </div>
    </li>
  )
}
