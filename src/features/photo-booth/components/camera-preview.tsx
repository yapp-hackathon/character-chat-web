import { useRef } from 'react'
import { createPortal } from 'react-dom'
import { Camera, Check, LoaderCircle, VideoOff } from 'lucide-react'

import { Button } from '@/components/ui'
import { useCamera } from '@/features/photo-booth/hooks/use-camera'
import { useFourShotCapture } from '@/features/photo-booth/hooks/use-four-shot-capture'
import { useFramePreload } from '@/features/photo-booth/hooks/use-frame-preload'
import { getPhotoBoothFrame } from '@/features/photo-booth/photo-booth-data'
import type { Character } from '@/types/character'

import { CameraFrame } from './camera-frame'
import { CapturedPhotos } from './captured-photos'

type CameraPreviewProps = {
  readonly character: Character
  readonly onComplete: (photos: readonly string[]) => void
  readonly footerTarget: HTMLElement | null
}

export function CameraPreview({ character, onComplete, footerTarget }: CameraPreviewProps) {
  const { videoRef, status, error, mirrored, start, stop } = useCamera()
  const ready = status === 'ready'
  const loading = status === 'loading'
  const previewRef = useRef<HTMLDivElement>(null)
  const capture = useFourShotCapture(videoRef, previewRef, mirrored, onComplete)
  const frame = getPhotoBoothFrame(character.id, capture.frameIndex)
  const frames = useFramePreload(character.id)

  return (
    <section aria-label="카메라 미리보기" className="mt-5 w-full max-w-80">
      <div ref={previewRef} className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-raised ring-1 ring-line">
        <video ref={videoRef} autoPlay playsInline muted onEmptied={capture.cancel} aria-label="실시간 카메라 미리보기" className={`absolute inset-0 h-full w-full object-cover ${mirrored ? '-scale-x-100' : ''} ${ready ? '' : 'invisible'}`} />
        {!ready && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6">
            {loading ? <LoaderCircle aria-hidden className="size-10 animate-spin text-accent-ink motion-reduce:animate-none" /> : <Camera aria-hidden className="size-10 text-ink-muted" />}
            <p role={error ? 'alert' : 'status'} className="text-sm leading-6 text-ink-muted">{error || (loading ? '카메라를 연결하고 있어요. 권한 요청을 확인해 주세요.' : '카메라를 켜고 화면 속 내 모습을 확인해 보세요.')}</p>
          </div>
        )}
        {ready && <CameraFrame key={frame.imageSrc} frame={frame} characterName={character.name} />}
        {ready && capture.flash && <div aria-hidden className="pointer-events-none absolute inset-0 bg-ink/60 motion-reduce:hidden" />}
        {ready && capture.preparing && (
          <div role="status" className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3 bg-surface/70 text-ink">
            <p className="text-lg font-semibold">촬영을 시작할게요</p>
            <span className="text-7xl font-bold tabular-nums">{capture.countdown}</span>
            <p className="text-sm">화면을 보며 포즈를 준비해 주세요</p>
          </div>
        )}
        {ready && capture.capturing && !capture.preparing && (
          <div role="status" className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 rounded-full bg-surface/90 px-3 py-2 text-ink">
            {capture.countdown === 0 ? <><Check aria-hidden className="size-4 text-accent-ink" /><span className="text-xs font-semibold">{capture.photos.length}컷 촬영 완료</span></> : <><span className="text-xs">{capture.photos.length + 1} / 4컷</span><span className="min-w-4 text-lg font-bold tabular-nums"><span className="sr-only">촬영까지 </span>{capture.countdown}<span className="sr-only">초</span></span></>}
          </div>
        )}
      </div>
      {footerTarget && createPortal(<div className="flex gap-3 [&>button]:h-12 [&>button]:flex-1">
        {ready || loading ? (
          <Button onClick={() => { capture.cancel(); stop() }}><VideoOff aria-hidden className="mr-2 size-4" />{loading ? '연결 취소' : '카메라 끄기'}</Button>
        ) : (
          <Button variant="accent" onClick={start}><Camera aria-hidden className="mr-2 size-4" />{status === 'error' ? '다시 시도' : '카메라 켜기'}</Button>
        )}
        {ready && !capture.capturing && <Button variant="accent" disabled={!frames.ready} onClick={capture.start} className="disabled:opacity-40"><Camera aria-hidden className="mr-2 size-4" />{frames.ready ? capture.photos.length ? '다시 촬영' : '네컷 촬영' : '프레임 준비 중'}</Button>}
        {capture.capturing && <Button variant="accent" onClick={capture.cancel}>촬영 취소</Button>}
      </div>, footerTarget)}
      <p className="mt-3 text-xs leading-5 text-ink-muted">{ready ? '시작 전 3초 동안 준비해요. 이후 각 컷마다 3초 카운트다운 후 총 네 장을 찍어요.' : '카메라 권한 요청이 나타나면 허용해 주세요.'}</p>
      {capture.error && <p role="alert" className="mt-3 text-sm text-ink-muted">{capture.error}</p>}
      {frames.error && <p role="alert" className="mt-3 text-sm text-ink-muted">프레임을 불러오지 못했어요. <button type="button" onClick={frames.retry} className="underline">다시 시도</button></p>}
      <CapturedPhotos photos={capture.photos} />
      {ready && frame.isPlaceholder && <p className="mt-2 text-xs text-ink-muted">현재는 공통 임시 캐릭터 프레임이에요.</p>}
    </section>
  )
}
