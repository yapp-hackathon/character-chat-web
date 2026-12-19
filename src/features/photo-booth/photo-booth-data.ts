import stageCharacterUrl from '@/assets/stage-character.webp'
import type { PhotoBoothFrame } from '@/types/photo-booth'

const defaultFrame: PhotoBoothFrame = {
  imageSrc: stageCharacterUrl,
  isPlaceholder: true,
  layout: 'portrait',
}

// 캐릭터별 투명 프레임 이미지가 준비되면 이곳에 등록한다. 이미지 비율은 3:4다.
const framesByCharacter: Readonly<Record<string, PhotoBoothFrame>> = {}

export function getPhotoBoothFrame(characterId: string): PhotoBoothFrame {
  return framesByCharacter[characterId] ?? defaultFrame
}
