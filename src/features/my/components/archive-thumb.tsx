import { BookOpen, Camera } from 'lucide-react'

import type { ArchiveItem } from '@/types/archive'

const kindIcons = { webtoon: BookOpen, 'four-cut': Camera }

/** 보관함 썸네일 한 칸(정사각형). 왼쪽 아래 아이콘이 종류를 알려 준다 — 사진 앱이 동영상에 길이를 다는 자리다. */
export function ArchiveThumb({ item }: { readonly item: ArchiveItem }) {
  const Icon = kindIcons[item.kind]

  return (
    <span className="relative flex size-full items-center justify-center overflow-hidden bg-raised">
      {item.imageUrl ? (
        <img src={item.imageUrl} alt="" className="size-full object-cover" />
      ) : item.kind === 'four-cut' ? (
        // 자리 그림: 흰 띠에 네 칸이 세로로 놓인 네컷 사진
        <span aria-hidden className="flex h-3/4 w-1/3 flex-col gap-0.5 rounded-sm bg-ink p-0.5">
          <span className="flex-1 bg-line" />
          <span className="flex-1 bg-line" />
          <span className="flex-1 bg-line" />
          <span className="flex-1 bg-line" />
        </span>
      ) : (
        // 자리 그림: 컷 크기가 들쭉날쭉한 웹툰 한 쪽
        <span aria-hidden className="flex h-3/4 w-1/2 flex-col gap-1">
          <span className="flex-2 rounded-sm bg-line" />
          <span className="flex-3 rounded-sm bg-line" />
          <span className="flex-2 rounded-sm bg-line" />
        </span>
      )}
      <Icon aria-hidden className="absolute bottom-1.5 left-1.5 size-4 text-ink" />
    </span>
  )
}
