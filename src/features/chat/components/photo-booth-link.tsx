import { preload } from 'react-dom'
import { Camera } from 'lucide-react'
import { Link } from 'react-router'

import { photoBoothPath } from '@/constants/routes'
import { getPhotoBoothFrames } from '@/data/photo-booth-frames'

export function PhotoBoothLink({ roomId, characterId }: { readonly roomId: string, readonly characterId: string }) {
  // 추가 메뉴를 연 시점부터 카메라 진입에 필요한 프레임을 준비한다.
  for (const frame of getPhotoBoothFrames(characterId)) {
    preload(frame.imageSrc, { as: 'image', fetchPriority: 'low' })
  }

  return (
    <Link to={photoBoothPath(roomId)} className="flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold text-ink hover:bg-surface focus-visible:outline-2 focus-visible:outline-accent-ink">
      <Camera aria-hidden className="size-4" />캐릭터 네컷
    </Link>
  )
}
