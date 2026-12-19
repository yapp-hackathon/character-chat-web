import stageCharacterUrl from '@/assets/stage-character.webp'
import type { PhotoBoothFrame } from '@/types/photo-booth'

const defaultFrame: PhotoBoothFrame = {
  imageSrc: stageCharacterUrl,
  isPlaceholder: true,
  layout: 'portrait',
}

// 캐릭터별 투명 프레임 이미지가 준비되면 이곳에 등록한다. 이미지 비율은 3:4다.
const framesByCharacter: Readonly<Record<string, readonly PhotoBoothFrame[]>> = {
  luna: [
    { imageSrc: '/photo-booth/frames/luna/KakaoTalk_Photo_2026-12-19-15-11-11 001.png', isPlaceholder: false, layout: 'portrait-left' },
    { imageSrc: '/photo-booth/frames/luna/KakaoTalk_Photo_2026-12-19-15-11-16 002.png', isPlaceholder: false, layout: 'portrait-left' },
    { imageSrc: '/photo-booth/frames/luna/KakaoTalk_Photo_2026-12-19-15-11-19 003.png', isPlaceholder: false, layout: 'portrait-left' },
    { imageSrc: '/photo-booth/frames/luna/KakaoTalk_Photo_2026-12-19-15-11-25 004.png', isPlaceholder: false, layout: 'portrait-left' },
  ],
}

const defaultFrames: readonly PhotoBoothFrame[] = [defaultFrame]

export function getPhotoBoothFrames(characterId: string): readonly PhotoBoothFrame[] {
  return framesByCharacter[characterId] ?? defaultFrames
}

export function getPhotoBoothFrame(characterId: string, index = 0): PhotoBoothFrame {
  const frames = getPhotoBoothFrames(characterId)
  return frames[index] ?? frames[0] ?? defaultFrame
}
