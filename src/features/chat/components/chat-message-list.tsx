import type { Ref } from 'react'
import { Info, RotateCw } from 'lucide-react'

import { Avatar } from '@/components/ui'
import { me } from '@/data/me'
import type { ChatMessage } from '@/types/chat'
import type { ChatFailure } from '@/types/chat-api'

import { ChatMessageContent } from './chat-message-content'

type ChatMessageListProps = {
  readonly messages: readonly ChatMessage[]
  readonly characterName: string
  readonly characterImageUrl?: string
  readonly waiting: boolean
  readonly failure: ChatFailure | null
  readonly onRetry: () => void
  readonly listRef?: Ref<HTMLOListElement>
}

const notices: Record<ChatFailure, string> = {
  unavailable: '답변을 받지 못했어요. 잠시 후 다시 시도해 주세요.',
  limit: '지금은 대화 요청 한도에 도달했어요. 잠시 후 다시 시도해 주세요.',
  timeout: '답변이 늦어지고 있어요. 다시 시도해 주세요.',
}

export function ChatMessageList({ messages, characterName, characterImageUrl, listRef, waiting, failure, onRetry }: ChatMessageListProps) {
  return (
    <ol ref={listRef} aria-label="대화 내역" className="flex flex-col gap-5">
      {messages.map(message => (
        <li key={message.id} data-message-id={message.id} data-expression={message.role === 'character' ? message.expression ?? 'smile' : undefined} className={message.role === 'user' ? 'flex justify-end gap-3' : 'flex gap-3'}>
          {message.role === 'narration' ? (
            <p className="w-full px-4 py-3 text-center text-xs leading-6 text-ink-muted"><span className="sr-only">상황 해설: </span>{message.content}</p>
          ) : (
            <>
              {message.role === 'character' && <Avatar name={characterName} imageUrl={characterImageUrl} />}
              <div className="min-w-0 max-w-[calc(100%-3.75rem)]">
                <p className={`mb-1 text-xs text-ink-muted ${message.role === 'user' ? 'text-right' : ''}`}>{message.role === 'user' ? '나' : characterName}</p>
                <p className={`whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm leading-6 ${message.role === 'user' ? 'rounded-tr-sm bg-accent text-on-accent' : 'rounded-tl-sm bg-raised text-ink'}`}>
                  {message.role === 'user' ? <ChatMessageContent content={message.content} /> : message.content || '…'}
                </p>
              </div>
              {message.role === 'user' && <Avatar name={me.nickname} imageUrl={me.imageUrl} />}
            </>
          )}
        </li>
      ))}
      {waiting && (
        <li className="flex gap-3" aria-hidden>
          <Avatar name={characterName} imageUrl={characterImageUrl} />
          <div>
            <p className="mb-1 text-xs text-ink-muted">{characterName}</p>
            <div className="flex h-12 items-center gap-1.5 rounded-2xl rounded-tl-sm bg-raised px-4">
              <span className="size-1.5 rounded-full bg-ink-muted motion-safe:animate-pulse" />
              <span className="size-1.5 rounded-full bg-ink-muted motion-safe:animate-pulse [animation-delay:160ms]" />
              <span className="size-1.5 rounded-full bg-ink-muted motion-safe:animate-pulse [animation-delay:320ms]" />
            </div>
          </div>
        </li>
      )}
      {failure && (
        <li className="flex items-center gap-2 rounded-xl border border-line px-3 py-2 text-xs leading-5 text-ink-muted">
          <Info aria-hidden className="size-4 shrink-0" />
          <p role="alert">{notices[failure]}</p>
          <button type="button" onClick={onRetry} className="ml-auto flex shrink-0 items-center gap-1 rounded-lg px-1 py-2 font-semibold text-accent-ink focus-visible:outline-2">
            <RotateCw aria-hidden className="size-3.5" />재시도
          </button>
        </li>
      )}
    </ol>
  )
}

