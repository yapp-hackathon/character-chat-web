import { getPhotoStrips } from '@/data/photo-strips'
import { getWebtoons } from '@/data/webtoons'
import type { ArchiveFilter, ArchiveItem } from '@/types/archive'

export const archiveFilters: readonly { readonly id: ArchiveFilter; readonly label: string }[] = [
  { id: 'all', label: '전체' },
  { id: 'photo', label: '네컷' },
  { id: 'webtoon', label: '웹툰' },
]

export async function getArchiveItems(roomId: string): Promise<{ readonly items: readonly ArchiveItem[]; readonly photoError: boolean }> {
  let photos: Awaited<ReturnType<typeof getPhotoStrips>> = []
  let photoError = false
  try { photos = await getPhotoStrips(roomId) } catch { photoError = true }
  const items = [
    ...photos.map(value => ({ kind: 'photo' as const, value })),
    ...getWebtoons(roomId).map(value => ({ kind: 'webtoon' as const, value })),
  ].sort((a, b) => b.value.createdAt - a.value.createdAt)
  return { items, photoError }
}

export function formatArchiveDate(createdAt: number) {
  return new Intl.DateTimeFormat('ko-KR', { month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date(createdAt))
}
