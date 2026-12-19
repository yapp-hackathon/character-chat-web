import type { WebtoonImage } from '@/types/webtoon'

// 완성된 웹툰 이미지 경로를 컷 순서대로 등록한다.
const imagesByRoom: Readonly<Record<string, readonly WebtoonImage[]>> = {
  'room-1': [
    { src: '/webtoon/1.png', alt: '루나의 웹툰 1페이지' },
    { src: '/webtoon/2.png', alt: '루나의 웹툰 2페이지' },
    { src: '/webtoon/3.png', alt: '루나의 웹툰 3페이지' },
    { src: '/webtoon/4.png', alt: '루나의 웹툰 4페이지' },
    { src: '/webtoon/5.png', alt: '루나의 웹툰 5페이지' },
  ],
  'room-2': [],
  'room-3': [],
}

export function getWebtoonImages(roomId: string): readonly WebtoonImage[] {
  return imagesByRoom[roomId] ?? []
}
