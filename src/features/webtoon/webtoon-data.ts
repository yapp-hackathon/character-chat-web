import type { WebtoonImage } from '@/types/webtoon'

// 완성된 웹툰 이미지 경로를 컷 순서대로 등록한다.
const imagesByRoom: Readonly<Record<string, readonly WebtoonImage[]>> = {
  'room-1': [],
  'room-2': [],
  'room-3': [],
}

export function getWebtoonImages(roomId: string): readonly WebtoonImage[] {
  return imagesByRoom[roomId] ?? []
}
