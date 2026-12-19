import type { PhotoStrip } from '@/types/photo-booth'
import type { Webtoon } from '@/types/webtoon'

export type ArchiveItem =
  | { readonly kind: 'photo'; readonly value: PhotoStrip }
  | { readonly kind: 'webtoon'; readonly value: Webtoon }

export type ArchiveFilter = 'all' | ArchiveItem['kind']
