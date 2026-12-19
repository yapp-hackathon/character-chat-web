import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Link, useParams, useSearchParams } from 'react-router'

import { Screen } from '@/components/ui'
import { archivePath, chatArchivePath, chatRoomPath } from '@/constants/routes'
import { chatRooms } from '@/data/chat-rooms'
import { preloadWebtoon } from '@/data/webtoon-images'
import { getWebtoon } from '@/data/webtoons'

import { WebtoonGeneration } from './components/webtoon-generation'
import { WebtoonViewer } from './components/webtoon-viewer'

export function WebtoonScreen() {
  const { webtoonId = '' } = useParams()
  const [params] = useSearchParams()
  const from = params.get('from')
  const [now, setNow] = useState(Date.now)
  const webtoon = useMemo(() => getWebtoon(webtoonId), [webtoonId])
  const generating = !!webtoon && now < webtoon.readyAt
  if (webtoon) preloadWebtoon(webtoon.roomId)

  useEffect(() => {
    if (!webtoon || !generating) return
    const timer = window.setTimeout(() => setNow(Date.now()), Math.max(0, webtoon.readyAt - Date.now()))
    return () => window.clearTimeout(timer)
  }, [webtoon, generating])

  const room = webtoon && chatRooms.find(item => item.id === webtoon.roomId)
  const roomPath = room && chatRoomPath(room.id)
  const archive = from === 'my-archive' ? archivePath : from === 'archive' && room ? chatArchivePath(room.id) : null
  const backPath = archive ? `${archive}?tab=webtoon` : roomPath ?? '/chat'

  return (
    <Screen title={generating ? '웹툰 생성 중' : '웹툰'} headerLeading={<Link to={backPath} aria-label={archive ? '보관함으로 돌아가기' : roomPath ? '대화방으로 돌아가기' : '채팅 목록으로 돌아가기'} className="rounded-full p-2 focus-visible:outline-2 focus-visible:outline-accent-ink"><ArrowLeft aria-hidden className="size-5" /></Link>}>
      {!webtoon ? (
        <section className="py-20 text-center">
          <h2 className="text-lg font-semibold">웹툰을 찾을 수 없어요</h2>
          <p className="mt-3 text-sm text-ink-muted">대화방에서 웹툰을 다시 만들어 주세요.</p>
          <Link to="/chat" className="mt-6 inline-flex rounded-full bg-accent px-5 py-3 text-sm text-on-accent">채팅 목록으로</Link>
        </section>
      ) : generating ? <WebtoonGeneration /> : <WebtoonViewer webtoon={webtoon} roomPath={roomPath} />}
    </Screen>
  )
}
