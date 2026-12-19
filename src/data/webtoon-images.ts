import { preload } from 'react-dom'

import page1 from '@/assets/webtoon/1.webp'
import page2 from '@/assets/webtoon/2.webp'
import page3 from '@/assets/webtoon/3.webp'
import page4 from '@/assets/webtoon/4.webp'
import page5 from '@/assets/webtoon/5.webp'
import type { WebtoonImage } from '@/types/webtoon'

const imagesByRoom: Readonly<Record<string, readonly WebtoonImage[]>> = {
  'room-1': [page1, page2, page3, page4, page5].map((src, index) => ({
    src, alt: `루나의 웹툰 ${index + 1}페이지`,
  })),
}

export function getWebtoonImages(roomId: string): readonly WebtoonImage[] {
  return imagesByRoom[roomId] ?? []
}

export function preloadWebtoon(roomId: string) {
  for (const image of getWebtoonImages(roomId)) {
    preload(image.src, { as: 'image', fetchPriority: 'low' })
  }
}
