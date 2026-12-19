import { useRef, useState, type ReactNode, type SubmitEvent } from 'react'
import { Asterisk, Send } from 'lucide-react'

import { maxMessageLength } from '@/types/chat-api'

import { ChatPlugins } from './chat-plugins'

type ChatComposerProps = {
  readonly onSend: (content: string) => void
  readonly streaming: boolean
  readonly finished: boolean
  readonly plugins?: ReactNode
  readonly placeholder?: string
}

export function ChatComposer({ onSend, streaming, finished, plugins, placeholder = '메시지를 입력하세요' }: ChatComposerProps) {
  const [draft, setDraft] = useState('')
  const inputRef = useRef<HTMLTextAreaElement>(null)

  function insertAction() {
    const input = inputRef.current
    if (!input || finished || draft.length + 2 > maxMessageLength) return
    const start = input.selectionStart ?? draft.length
    const end = input.selectionEnd ?? start
    setDraft(`${draft.slice(0, start)}*${draft.slice(start, end)}*${draft.slice(end)}`)
    requestAnimationFrame(() => {
      input.focus()
      input.setSelectionRange(start + 1, end + 1)
    })
  }

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!draft.trim() || streaming || finished) return
    onSend(draft.trim())
    setDraft('')
  }

  return (
    <form onSubmit={submit} className="shrink-0 border-t border-line bg-surface px-4 pt-3 pb-[calc(env(safe-area-inset-bottom)+12px)]">
      <div className="flex items-center gap-2 rounded-2xl border border-line bg-raised p-2">
        {plugins && <ChatPlugins>{plugins}</ChatPlugins>}
        <textarea
          ref={inputRef}
          aria-label="메시지"
          value={draft}
          onChange={event => setDraft(event.target.value)}
          placeholder={placeholder}
          disabled={finished}
          maxLength={maxMessageLength}
          rows={2}
          onKeyDown={event => {
            if (event.key !== 'Enter' || event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229) return
            if (!event.shiftKey && !window.matchMedia('(pointer: coarse)').matches) {
              event.preventDefault()
              event.currentTarget.form?.requestSubmit()
            }
          }}
          className="max-h-40 min-w-0 flex-1 resize-none bg-transparent px-2 py-2 text-sm text-ink outline-none placeholder:text-ink-muted disabled:opacity-50"
        />
        <button
          type="button"
          aria-label="행동·상황 설명 추가"
          title="행동·상황 설명을 *로 감싸기"
          disabled={finished}
          onMouseDown={event => event.preventDefault()}
          onClick={insertAction}
          className="rounded-xl p-3 text-ink-muted hover:bg-surface hover:text-ink focus-visible:outline-2 focus-visible:outline-accent-ink disabled:opacity-40"
        >
          <Asterisk aria-hidden className="size-4" />
        </button>
        <button type="submit" aria-label="메시지 보내기" disabled={!draft.trim() || streaming || finished} className="rounded-xl bg-accent p-3 text-on-accent focus-visible:outline-2 focus-visible:outline-accent-ink disabled:opacity-40">
          <Send aria-hidden className="size-4" />
        </button>
      </div>
    </form>
  )
}
