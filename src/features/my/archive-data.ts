import { deletePhotoStrip, getPhotoStrips } from '@/data/photo-strips'
import { getWebtoonImages } from '@/data/webtoon-images'
import { deleteWebtoon, getWebtoons } from '@/data/webtoons'
import type { ArchiveItem, ArchiveKind } from '@/types/archive'

export const archiveKindLabels: Readonly<Record<ArchiveKind, string>> = {
  webtoon: '웹툰',
  'four-cut': '네컷',
}

const date = new Intl.DateTimeFormat('ko-KR', { month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })

/** 내정보에서는 전체를, 대화방에서는 그 방에서 만든 것만 최근 순으로 보여 준다. */
export async function getArchiveItems(roomId?: string) {
  let photos: Awaited<ReturnType<typeof getPhotoStrips>> = []
  let photoError = false
  try {
    photos = await getPhotoStrips(roomId)
  } catch {
    photoError = true
  }
  const items: ArchiveItem[] = [
    ...photos.map(photo => ({ ...photo, kind: 'four-cut' as const, title: '함께한 네컷' })),
    ...getWebtoons(roomId).map(({ id, roomId, createdAt, title }) => ({
      id, roomId, createdAt, title, kind: 'webtoon' as const, imageUrl: getWebtoonImages(roomId)[0]?.src,
    })),
  ].sort((a, b) => b.createdAt - a.createdAt).map(item => ({ ...item, createdAt: date.format(item.createdAt) }))
  return { items, photoError }
}

export async function deleteArchiveItems(items: readonly ArchiveItem[]) {
  const results = await Promise.allSettled(items.map(async item => {
    if (item.kind === 'four-cut') await deletePhotoStrip(item.id)
    else deleteWebtoon(item.id)
  }))
  return results.filter(result => result.status === 'fulfilled').length
}
