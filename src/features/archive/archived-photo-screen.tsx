import { ArrowLeft, Download } from 'lucide-react'
import { Link, useParams, useSearchParams } from 'react-router'

import { Screen } from '@/components/ui'
import { archivePath, chatArchivePath } from '@/constants/routes'

import { useArchivedPhoto } from '@/features/archive/hooks/use-archived-photo'

export function ArchivedPhotoScreen() {
  const { roomId = '', photoId = '' } = useParams()
  const [params] = useSearchParams()
  const archive = params.get('from') === 'my-archive' ? archivePath : chatArchivePath(roomId)
  const { photo: stored, loading, error, retry } = useArchivedPhoto(photoId)
  const photo = stored?.roomId === roomId ? stored : undefined

  return (
    <Screen
      title="네컷 사진"
      headerLeading={<Link to={`${archive}?tab=photo`} aria-label="보관함으로 돌아가기" className="rounded-full p-2 focus-visible:outline-2 focus-visible:outline-accent-ink"><ArrowLeft aria-hidden className="size-5" /></Link>}
      footer={photo && <div className="shrink-0 border-t border-line bg-surface px-5 pt-3 pb-[calc(env(safe-area-inset-bottom)+16px)]"><a href={photo.imageUrl} download="character-four-cuts.png" className="flex h-12 items-center justify-center gap-2 rounded-full bg-accent text-sm font-semibold text-on-accent focus-visible:outline-2 focus-visible:outline-accent-ink"><Download aria-hidden className="size-4" />사진 저장</a></div>}
    >
      {loading ? <p role="status" className="py-16 text-center text-sm text-ink-muted">사진을 불러오고 있어요.</p> : error ? <div role="alert" className="py-16 text-center text-sm text-ink-muted"><p>사진을 불러오지 못했어요.</p><button type="button" onClick={retry} className="mt-3 underline">다시 시도</button></div> : photo ? <img src={photo.imageUrl} alt="보관한 세로 네컷 사진" className="mx-auto h-auto max-h-[75dvh] max-w-full object-contain" /> : (
        <section className="py-16 text-center">
          <h2 className="font-semibold">사진을 찾을 수 없어요</h2>
          <Link to={archive} className="mt-5 inline-flex rounded-full border border-line px-5 py-3 text-sm">보관함으로</Link>
        </section>
      )}
    </Screen>
  )
}
