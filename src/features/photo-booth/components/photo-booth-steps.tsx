import { useEffect, useRef, useState } from 'react'

import type { Character } from '@/types/character'

import { CameraPreview } from './camera-preview'
import { PhotoStripResult } from './photo-strip-result'

type PhotoBoothStepsProps = {
  readonly character: Character
  readonly footerTarget: HTMLElement | null
  readonly roomId: string
}

export function PhotoBoothSteps({ character, footerTarget, roomId }: PhotoBoothStepsProps) {
  const [photos, setPhotos] = useState<readonly string[] | null>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true })
    headingRef.current?.scrollIntoView({ block: 'start' })
  }, [photos])

  return (
    <section className="flex flex-col items-center py-4 text-center">
      <p className="text-xs font-semibold text-accent-ink">{photos ? '2 / 2 · 결과' : '1 / 2 · 촬영'}</p>
      <h2 ref={headingRef} tabIndex={-1} className="mt-2 scroll-mt-20 text-lg font-bold outline-none">{photos ? '우리의 네컷이 완성됐어요' : `${character.name}와 함께하는 네컷`}</h2>
      {photos ? (
        <>
          <PhotoStripResult photos={photos} characterName={character.name} footerTarget={footerTarget} onRetake={() => setPhotos(null)} roomId={roomId} characterId={character.id} />
        </>
      ) : <CameraPreview character={character} onComplete={setPhotos} footerTarget={footerTarget} />}
    </section>
  )
}
