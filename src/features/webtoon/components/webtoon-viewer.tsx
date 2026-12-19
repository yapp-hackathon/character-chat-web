import { Link } from 'react-router'

import { chatRoomPath } from '@/constants/routes'
import { getCharacter } from '@/data/characters'
import { me } from '@/data/me'
import type { Webtoon } from '@/types/webtoon'

import { WebtoonPanel } from './webtoon-panel'

export function WebtoonViewer({ webtoon }: { readonly webtoon: Webtoon }) {
  const name = getCharacter(webtoon.characterId)?.name ?? '캐릭터'

  return (
    <>
      <section className="py-8 text-center">
        <p className="text-xs font-semibold text-accent-ink">우리의 대화가 한 편의 이야기로</p>
        <h2 className="mt-3 text-2xl font-bold">{webtoon.title}</h2>
        <p className="mt-3 text-sm text-ink-muted">{name} 그리고 {me.nickname}</p>
        <p className="mt-2 text-xs text-ink-muted">임시 일러스트로 구성한 웹툰 미리보기예요.</p>
      </section>
      <ol aria-label="웹툰 장면" className="space-y-6">
        {webtoon.messages.map((message, index) => <WebtoonPanel key={message.id} message={message} characterName={name} userName={me.nickname} number={index + 1} />)}
      </ol>
      <div className="py-12 text-center">
        <p className="mb-5 text-sm text-ink-muted">이야기는 계속돼요.</p>
        <Link to={chatRoomPath(webtoon.roomId)} className="inline-flex rounded-full bg-accent px-5 py-3 text-sm font-semibold text-on-accent focus-visible:outline-2 focus-visible:outline-accent-ink">대화 이어가기</Link>
      </div>
    </>
  )
}
