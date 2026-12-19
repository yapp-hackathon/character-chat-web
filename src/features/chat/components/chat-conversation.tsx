import { useState } from 'react'
import { Archive, ArrowLeft, RotateCcw } from 'lucide-react'
import { Link } from 'react-router'

import appIcon from '@/assets/app-icon.webp'
import { Screen } from '@/components/ui'
import { chatArchivePath } from '@/constants/routes'
import type { Character } from '@/types/character'
import type { ChatRoom, ChatScenario } from '@/types/chat'

import { useChatSession } from '@/features/chat/hooks/use-chat-session'
import { useScrollExpression } from '@/features/chat/hooks/use-scroll-expression'
import { ChatCharacter } from './chat-character'
import { ChatComposer } from './chat-composer'
import { ChatMessageList } from './chat-message-list'
import { ChatWorldIntro } from './chat-world-intro'
import { CreateWebtoonButton } from './create-webtoon-button'
import { PhotoBoothLink } from './photo-booth-link'

type ChatConversationProps = {
  readonly room: ChatRoom
  readonly character: Character
  readonly scenario: ChatScenario
}

export function ChatConversation({ room, character, scenario }: ChatConversationProps) {
  const { session, streaming, send, restart, finished, saveFailed } = useChatSession(room, scenario)
  const [confirmRestart, setConfirmRestart] = useState(false)
  const [composerKey, setComposerKey] = useState(0)
  const { listRef, endRef, activeMessage } = useScrollExpression(session.messages)

  return (
    <Screen
      title={character.name}
      action={<Link to={chatArchivePath(room.id)} aria-label="대화방 보관함" className="flex items-center gap-1.5 rounded-full p-2 text-sm text-ink focus-visible:outline-2 focus-visible:outline-accent-ink"><Archive aria-hidden className="size-5" /><span>보관함</span></Link>}
      headerLeading={<Link to="/chat" aria-label="채팅 목록으로 돌아가기" className="rounded-full p-2 focus-visible:outline-2 focus-visible:outline-accent-ink"><ArrowLeft aria-hidden className="size-5" /></Link>}
      footer={<ChatComposer key={composerKey} onSend={send} streaming={streaming} finished={finished} plugins={<><CreateWebtoonButton roomId={room.id} characterId={character.id} title={scenario.worldTitle} messages={session.messages} streaming={streaming} /><PhotoBoothLink roomId={room.id} /></>} />}
    >
      <div className="mb-4 flex items-center justify-between gap-3 text-xs text-ink-muted">
        <span>{saveFailed ? '대화를 저장하지 못했어요. 이 화면에서 계속 대화할 수 있어요.' : '이 브라우저에서 대화를 이어갈 수 있어요.'}</span>
        <button type="button" onClick={() => setConfirmRestart(true)} className="flex shrink-0 items-center gap-1 rounded-lg p-2 text-ink focus-visible:outline-2 focus-visible:outline-accent-ink"><RotateCcw aria-hidden className="size-3" />처음부터</button>
      </div>
      {confirmRestart && (
        <section aria-label="대화 재시작 확인" className="mb-5 rounded-xl border border-line bg-raised p-4 text-sm">
          <p>지금까지의 대화를 지우고 첫 장면부터 시작할까요?</p>
          <div className="mt-3 flex gap-3">
            <button type="button" onClick={() => { restart(); setComposerKey(current => current + 1); setConfirmRestart(false) }} className="rounded-lg bg-accent px-3 py-2 text-on-accent">다시 시작</button>
            <button type="button" onClick={() => setConfirmRestart(false)} className="rounded-lg border border-line px-3 py-2">취소</button>
          </div>
        </section>
      )}
      <ChatWorldIntro scenario={scenario} />
      <ChatCharacter name={character.name} expression={activeMessage?.expression ?? 'smile'} activeContent={activeMessage?.content} />
      <ChatMessageList listRef={listRef} messages={session.messages} characterName={character.name} characterImageUrl={character.id === 'luna' ? appIcon : character.imageUrl} />
      <div role="status" className="sr-only">{streaming ? '답변을 작성하고 있어요.' : finished ? '이 장면이 끝났어요.' : '메시지를 보낼 수 있어요.'}</div>
      <div ref={endRef} />
    </Screen>
  )
}
