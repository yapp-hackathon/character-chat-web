import { Avatar } from '@/components/ui'
import type { ChatMessage } from '@/types/chat'

type WebtoonPanelProps = {
  readonly message: ChatMessage
  readonly characterName: string
  readonly userName: string
  readonly number: number
}

export function WebtoonPanel({ message, characterName, userName, number }: WebtoonPanelProps) {
  if (message.role === 'narration') {
    return <li className="px-5 py-12 text-center text-sm leading-8 text-ink-muted"><span className="sr-only">상황 해설: </span>{message.content}</li>
  }

  const isUser = message.role === 'user'
  const name = isUser ? userName : characterName

  return (
    <li className="relative overflow-hidden rounded-2xl border border-line bg-raised p-5">
      <span className="text-xs text-ink-muted">{String(number).padStart(2, '0')}</span>
      <div className={`mt-4 flex ${isUser ? 'justify-end' : 'justify-start'}`}>
        <div className={`max-w-[90%] rounded-2xl border border-line px-4 py-3 ${isUser ? 'rounded-br-sm bg-accent text-on-accent' : 'rounded-bl-sm bg-surface text-ink'}`}>
          <p className="mb-2 text-xs font-semibold">{name}</p>
          <p className="whitespace-pre-wrap break-words text-sm leading-7">{message.content}</p>
        </div>
      </div>
      <div className={`mt-5 flex min-h-36 items-end ${isUser ? 'justify-end' : 'justify-start'}`}>
        {isUser ? <Avatar name={userName} size="lg" /> : <img src={`/characters/${message.expression ?? 'calm'}.svg`} alt={`${characterName}의 장면 일러스트`} className="h-56 w-48 object-contain" />}
      </div>
    </li>
  )
}
