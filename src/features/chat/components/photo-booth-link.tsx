import { Camera } from 'lucide-react'
import { Link } from 'react-router'

import { photoBoothPath } from '@/constants/routes'

export function PhotoBoothLink({ roomId }: { readonly roomId: string }) {
  return (
    <Link to={photoBoothPath(roomId)} className="flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold text-ink hover:bg-surface focus-visible:outline-2 focus-visible:outline-accent-ink">
      <Camera aria-hidden className="size-4" />캐릭터 네컷
    </Link>
  )
}
