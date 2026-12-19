import type { Character } from '@/types/character'

export const characters: readonly Character[] = [
  { id: 'luna', name: '루나', tagline: '밤하늘만 보면 말이 많아지는 천문학자', imageUrl: '/characters/luna.png' },
  { id: 'kai', name: '카이', tagline: '무뚝뚝하지만 단골은 다 기억하는 바리스타' },
  { id: 'momo', name: '모모', tagline: '하루 종일 수다 떨고 싶은 고양이' },
  { id: 'sera', name: '세라', tagline: '사소한 단서도 놓치지 않는 탐정' },
  { id: 'dain', name: '다인', tagline: '새벽 라디오를 진행하는 DJ' },
  { id: 'rio', name: '리오', tagline: '길 위에서 사는 여행 작가' },
  { id: 'haru', name: '하루', tagline: '식물에게 이름을 붙여 주는 정원사' },
  { id: 'jun', name: '준', tagline: '져도 한 판 더를 외치는 게이머' },
]

export function getCharacter(id: string) {
  return characters.find(character => character.id === id)
}
