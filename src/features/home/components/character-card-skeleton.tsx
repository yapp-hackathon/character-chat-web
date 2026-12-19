/** 이름과 대사는 사진 안에 들어가므로 바깥에는 태그와 소개 자리만 남긴다. */
export function CharacterCardSkeleton() {
  return (
    <li className="flex flex-col gap-2">
      <span className="aspect-4/5 rounded-2xl bg-raised" />
      <div className="px-1">
        <span className="block h-5 w-20 rounded-md bg-raised" />
        <span className="mt-2 mb-1 block h-3 rounded bg-raised" />
        <span className="mt-1 mb-1 block h-3 w-2/3 rounded bg-raised" />
      </div>
    </li>
  )
}
