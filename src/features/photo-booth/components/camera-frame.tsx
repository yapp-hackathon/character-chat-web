import { useState } from 'react'

import type { PhotoBoothFrame } from '@/types/photo-booth'

type CameraFrameProps = {
  readonly frame: PhotoBoothFrame
  readonly characterName: string
}

export function CameraFrame({ frame, characterName }: CameraFrameProps) {
  const [failed, setFailed] = useState(false)

  return failed ? (
    <p role="alert" className="pointer-events-none absolute inset-x-3 bottom-3 rounded-lg bg-surface/90 px-3 py-2 text-xs text-ink">프레임을 불러오지 못했어요.</p>
  ) : (
    <>
      {frame.layout === 'portrait' && <div data-frame-border aria-hidden className="pointer-events-none absolute inset-3 rounded-xl border-2 border-line" />}
      <img
        data-camera-frame
        src={frame.imageSrc}
        alt={`${characterName}와 함께하는 ${frame.isPlaceholder ? '임시 ' : ''}촬영 프레임`}
        onError={() => setFailed(true)}
        draggable={false}
        className={`pointer-events-none absolute select-none object-contain ${frame.layout === 'portrait-left' ? 'bottom-0 left-0 h-full w-[65%] object-bottom' : frame.layout === 'portrait' ? 'right-2 bottom-2 h-3/4 w-1/2 object-bottom' : 'inset-0 h-full w-full'}`}
      />
    </>
  )
}
