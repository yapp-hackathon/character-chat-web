import { useRef, useState } from 'react'
import { BookImage } from 'lucide-react'
import { useNavigate } from 'react-router'

import { webtoonPath } from '@/constants/routes'
import { createWebtoon } from '@/data/webtoons'
import type { ChatMessage } from '@/types/chat'

type CreateWebtoonButtonProps = {
  readonly roomId: string
  readonly characterId: string
  readonly title: string
  readonly messages: readonly ChatMessage[]
  readonly streaming: boolean
}

export function CreateWebtoonButton({ roomId, characterId, title, messages, streaming }: CreateWebtoonButtonProps) {
  const navigate = useNavigate()
  const busy = useRef(false)
  const [error, setError] = useState(false)
  const disabled = streaming || !messages.some(message => message.role === 'user')

  function generate() {
    if (disabled || busy.current) return
    busy.current = true
    try {
      const webtoon = createWebtoon({ roomId, characterId, title, messages })
      navigate(webtoonPath(webtoon.id))
    } catch {
      busy.current = false
      setError(true)
    }
  }

  return (
    <div>
      <button type="button" onClick={generate} disabled={disabled} title={streaming ? '답변이 끝나면 만들 수 있어요' : disabled ? '메시지를 보내고 답변을 받은 뒤 만들 수 있어요' : '지금까지의 대화로 웹툰 만들기'} className="inline-flex w-full items-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold text-ink hover:bg-surface focus-visible:outline-2 focus-visible:outline-accent-ink disabled:opacity-40">
        <BookImage aria-hidden className="size-4" />웹툰 만들기
      </button>
      {disabled && <p className="px-3 text-xs leading-5 text-ink-muted">{streaming ? '답변이 끝나면 만들 수 있어요.' : '대화를 주고받은 뒤 만들 수 있어요.'}</p>}
      {error && <p role="alert" className="mt-2 text-xs text-ink-muted">웹툰을 저장하지 못했어요. 브라우저 저장 공간을 확인하고 다시 시도해 주세요.</p>}
    </div>
  )
}
