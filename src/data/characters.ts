import lunaThumbnailUrl from '@/assets/thumbnails/luna.webp'
import type { Character } from '@/types/character'

/**
 * 캐릭터 사진. src/assets/characters/<캐릭터 id>.webp(png · jpg 도 된다)를 넣으면 그 캐릭터의 imageUrl 이 된다.
 * 파일이 없는 캐릭터는 imageUrl 이 비고, 화면이 이니셜로 대신한다. 코드를 고칠 필요는 없다.
 * 경로를 '@/' 로 쓰면 glob 이 파일을 찾지 못해 '/src/' 로 적었다.
 */
const photoUrls = import.meta.glob<string>('/src/assets/characters/*.{webp,png,jpg}', { eager: true, query: '?url', import: 'default' })

function getPhotoUrl(characterId: string) {
  return Object.entries(photoUrls).find(([path]) => path.split('/').pop()?.split('.')[0] === characterId)?.[1]
}

const profiles: readonly Character[] = [
  { id: 'luna', name: '루나', tagline: '밤하늘만 보면 말이 많아지는 천문학자', imageUrl: lunaThumbnailUrl },
  { id: 'kai', name: '카이', tagline: '무뚝뚝하지만 단골은 다 기억하는 바리스타', imageUrl: '/characters/kai.webp' },
  { id: 'momo', name: '모모', tagline: '하루 종일 수다 떨고 싶은 고양이', imageUrl: '/characters/momo.webp' },
  { id: 'sera', name: '세라', tagline: '사소한 단서도 놓치지 않는 탐정', imageUrl: '/characters/sera.webp' },
  { id: 'dain', name: '다인', tagline: '새벽 라디오를 진행하는 DJ', imageUrl: '/characters/dain.webp' },
  { id: 'rio', name: '리오', tagline: '길 위에서 사는 여행 작가', imageUrl: '/characters/rio.webp' },
  { id: 'haru', name: '하루', tagline: '식물에게 이름을 붙여 주는 정원사', imageUrl: '/characters/haru.webp' },
  { id: 'jun', name: '준', tagline: '져도 한 판 더를 외치는 게이머', imageUrl: '/characters/jun.webp' },
]

export const characters: readonly Character[] = profiles.map(profile => ({ ...profile, imageUrl: getPhotoUrl(profile.id) ?? profile.imageUrl }))

export function getCharacter(id: string) {
  return characters.find(character => character.id === id)
}
