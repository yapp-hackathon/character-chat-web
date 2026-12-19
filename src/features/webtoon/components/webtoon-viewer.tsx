import { Link } from 'react-router'

import { getCharacter } from '@/data/characters'
import { me } from '@/data/me'
import type { Webtoon } from '@/types/webtoon'

import { getWebtoonImages } from '@/features/webtoon/webtoon-data'

type WebtoonViewerProps = {
  readonly webtoon: Webtoon
  readonly roomPath?: string
}

export function WebtoonViewer({ webtoon, roomPath }: WebtoonViewerProps) {
  const name = getCharacter(webtoon.characterId)?.name ?? '캐릭터'
  const images = getWebtoonImages(webtoon.roomId)

  return (
    <>
      <section className="py-8 text-center">
        <p className="text-xs font-semibold text-accent-ink">우리의 대화가 한 편의 이야기로</p>
        <h2 className="mt-3 text-2xl font-bold">{webtoon.title}</h2>
        <p className="mt-3 text-sm text-ink-muted">{name} 그리고 {me.nickname}</p>
      </section>
      {images.length > 0 ? (
        <ol aria-label="웹툰 장면" className="border-b-4 border-snow">
          {images.map((image, index) => (
            <li key={`${image.src}-${index}`}>
              <img src={image.src} alt={image.alt} width={1512} height={2688} decoding="async" fetchPriority={index === 0 ? 'high' : 'auto'} className="block h-auto w-full" />
            </li>
          ))}
        </ol>
      ) : (
        <p role="status" className="rounded-2xl border border-line bg-raised px-5 py-16 text-center text-sm text-ink-muted">웹툰을 준비하고 있어요.</p>
      )}
      {roomPath && (
        <div className="py-12 text-center">
          <p className="mb-5 text-sm text-ink-muted">이야기는 계속돼요.</p>
          <Link to={roomPath} className="inline-flex rounded-full bg-accent px-5 py-3 text-sm font-semibold text-on-accent focus-visible:outline-2 focus-visible:outline-accent-ink">대화 이어가기</Link>
        </div>
      )}
    </>
  )
}
