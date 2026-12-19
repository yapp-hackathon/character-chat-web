import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router'

import { Screen } from '@/components/ui'
import { chatRoomPath } from '@/constants/routes'
import { chatRooms } from '@/data/chat-rooms'
import { getCharacter } from '@/data/characters'

import { PhotoBoothSteps } from './components/photo-booth-steps'

export function PhotoBoothScreen() {
  const [footerTarget, setFooterTarget] = useState<HTMLDivElement | null>(null)
  const { roomId } = useParams()
  const room = chatRooms.find(item => item.id === roomId)
  const character = room && getCharacter(room.characterId)
  const backPath = room ? chatRoomPath(room.id) : '/chat'

  return (
    <Screen title="캐릭터 네컷" footer={character ? <div ref={setFooterTarget} className="shrink-0 border-t border-line bg-surface px-5 pt-3 pb-[calc(env(safe-area-inset-bottom)+16px)]" /> : undefined} headerLeading={<Link to={backPath} aria-label={room ? '대화방으로 돌아가기' : '채팅 목록으로 돌아가기'} className="rounded-full p-2 focus-visible:outline-2 focus-visible:outline-accent-ink"><ArrowLeft aria-hidden className="size-5" /></Link>}>
      {character ? (
        <PhotoBoothSteps key={room.id} character={character} footerTarget={footerTarget} roomId={room.id} />
      ) : (
        <section className="py-20 text-center">
          <h2 className="text-lg font-semibold">대화방을 찾을 수 없어요</h2>
          <Link to="/chat" className="mt-6 inline-flex rounded-full bg-accent px-5 py-3 text-sm text-on-accent">채팅 목록으로</Link>
        </section>
      )}
    </Screen>
  )
}
import { useState } from 'react'
