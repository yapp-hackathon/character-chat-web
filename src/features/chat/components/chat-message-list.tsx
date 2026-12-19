import { Avatar } from '@/components/ui'
import { me } from '@/data/me'
import type { ChatMessage } from '@/types/chat'

import { ChatMessageContent } from './chat-message-content'

type ChatMessageListProps = {
  readonly messages: readonly ChatMessage[]
  readonly characterName: string
  readonly characterImageUrl?: string
  readonly listRef?: Ref<HTMLOListElement>
}

export function ChatMessageList({ messages, characterName, characterImageUrl, listRef }: ChatMessageListProps) {
  return (
    <ol ref={listRef} aria-label="대화 내역" className="flex flex-col gap-5">
      {messages.map(message => (
        <li key={message.id} data-character-message-id={message.role === 'character' ? message.id : undefined} className={message.role === 'user' ? 'flex justify-end gap-3' : 'flex gap-3'}>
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
    </ol>
  )
}
import type { Ref } from 'react'

