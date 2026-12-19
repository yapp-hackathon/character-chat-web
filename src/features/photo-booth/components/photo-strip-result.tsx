import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Download, LoaderCircle } from 'lucide-react'

import { Button } from '@/components/ui'
import { savePhotoStrip } from '@/data/photo-strips'
import { composePhotoStrip } from '@/features/photo-booth/compose-photo-strip'

type PhotoStripResultProps = {
  readonly photos: readonly string[]
  readonly characterName: string
  readonly footerTarget: HTMLElement | null
  readonly onRetake: () => void
  readonly roomId: string
  readonly characterId: string
}

export function PhotoStripResult({ photos, characterName, footerTarget, onRetake, roomId, characterId }: PhotoStripResultProps) {
  const [result, setResult] = useState<{ readonly url: string; readonly error: boolean; readonly blob: Blob | null }>({ url: '', error: false, blob: null })
  const [attempt, setAttempt] = useState(0)
  const photoIdRef = useRef('')
  const [saveState, setSaveState] = useState<'saving' | 'saved' | 'error'>('saving')
  const [saveAttempt, setSaveAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false
    let objectUrl = ''
    composePhotoStrip(photos, characterName).then(blob => {
      if (cancelled) return
      photoIdRef.current ||= crypto.randomUUID()
      objectUrl = URL.createObjectURL(blob)
      setResult({ url: objectUrl, error: false, blob })
    }).catch(() => {
      if (!cancelled) setResult({ url: '', error: true, blob: null })
    })
    return () => {
      cancelled = true
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [photos, characterName, attempt, roomId, characterId])

  useEffect(() => {
    if (!result.blob) return
    let cancelled = false
    savePhotoStrip({ id: photoIdRef.current, roomId, characterId, image: result.blob }).then(() => {
      if (!cancelled) setSaveState('saved')
    }).catch(() => {
      if (!cancelled) setSaveState('error')
    })
    return () => { cancelled = true }
  }, [result.blob, roomId, characterId, saveAttempt])

  return (
    <section aria-label="완성된 네컷 사진" className="mt-4 w-full">
      {result.error ? (
        <div className="mt-4">
          <p role="alert" className="mb-3 text-sm text-ink-muted">사진을 합치지 못했어요. 다시 시도해 주세요.</p>
        </div>
      ) : result.url ? (
        <>
          <img src={result.url} alt={`${characterName}와 함께 촬영한 세로 네컷 사진`} className="mx-auto h-auto max-h-[70dvh] w-auto max-w-full rounded-lg object-contain" />
          <p role="status" className="mt-3 text-xs leading-5 text-ink-muted">{saveState === 'saved' ? '보관함에 담았어요. PNG로도 저장할 수 있어요.' : saveState === 'saving' ? '보관함에 저장하고 있어요.' : '보관함에 저장하지 못했어요. 저장 공간과 브라우저 설정을 확인해 주세요.'}</p>
          {saveState === 'error' && <button type="button" onClick={() => { setSaveState('saving'); setSaveAttempt(current => current + 1) }} className="mt-2 text-sm text-ink underline">보관함 저장 다시 시도</button>}
        </>
      ) : (
        <p role="status" className="mt-5 flex items-center justify-center gap-2 text-sm text-ink-muted"><LoaderCircle aria-hidden className="size-4 animate-spin motion-reduce:animate-none" />네 장의 사진을 합치고 있어요.</p>
      )}
      {footerTarget && createPortal(
        <div className="flex gap-3 [&>button]:h-12 [&>button]:flex-1">
          <Button onClick={onRetake}>다시 촬영</Button>
          {result.error ? (
            <Button variant="accent" onClick={() => { setResult({ url: '', error: false, blob: null }); setAttempt(current => current + 1) }}>합성 다시 시도</Button>
          ) : result.url ? (
            <a href={result.url} download="character-four-cuts.png" className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-accent px-4 text-sm font-semibold text-on-accent focus-visible:outline-2 focus-visible:outline-accent-ink"><Download aria-hidden className="size-4" />사진 저장</a>
          ) : <Button variant="accent" disabled className="opacity-40">합성 중…</Button>}
        </div>, footerTarget,
      )}
    </section>
  )
}
