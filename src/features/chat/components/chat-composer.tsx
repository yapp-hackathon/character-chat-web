import { useLayoutEffect, useRef, useState, type ReactNode, type SubmitEvent } from 'react'
import { ArrowUp, Asterisk } from 'lucide-react'

import { maxMessageLength } from '@/types/chat-api'

import { ChatPlugins } from './chat-plugins'

type ChatComposerProps = {
  readonly onSend: (content: string) => void
  readonly streaming: boolean
  readonly finished: boolean
  readonly plugins?: ReactNode
  readonly placeholder?: string
}

export function ChatComposer({ onSend, streaming, finished, plugins, placeholder = '메시지 보내기' }: ChatComposerProps) {
  const [draft, setDraft] = useState('')
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const canSend = !!draft.trim() && !streaming && !finished
  const canInsert = !finished && draft.length + 2 <= maxMessageLength

  // field-sizing을 지원하지 않는 웹뷰에서도 한 줄부터 다섯 줄까지 늘어난다.
  useLayoutEffect(() => {
    const input = inputRef.current
    if (!input || CSS.supports('field-sizing', 'content')) return
    input.rows = 1
    input.rows = Math.min(5, Math.ceil(input.scrollHeight / parseFloat(getComputedStyle(input).lineHeight)))
  }, [draft])

  function insertAction() {
    const input = inputRef.current
    if (!input || !canInsert) return
    const start = input.selectionStart
    const end = input.selectionEnd
    setDraft(`${draft.slice(0, start)}*${draft.slice(start, end)}*${draft.slice(end)}`)
    requestAnimationFrame(() => {
      input.focus()
      input.setSelectionRange(start + 1, end + 1)
    })
  }

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!canSend) return
    onSend(draft.trim())
    setDraft('')
  }

  return (
    <form onSubmit={submit} className="flex shrink-0 items-end gap-2 bg-surface px-4 pt-2 pb-[calc(env(safe-area-inset-bottom)+12px)]">
      <ChatPlugins>
        <button
          type="button"
          disabled={!canInsert}
          onClick={insertAction}
          className="flex w-full items-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold text-ink hover:bg-surface focus-visible:outline-2 focus-visible:outline-accent-ink disabled:opacity-40"
        >
          <Asterisk aria-hidden className="size-4" />행동 묘사
        </button>
        {plugins}
      </ChatPlugins>
      <div className="flex min-w-0 flex-1 items-end gap-1 rounded-3xl bg-raised pr-0.5 pl-4 ring-1 ring-line ring-inset transition-colors focus-within:ring-accent-ink/45 motion-reduce:transition-none">
        <textarea
          ref={inputRef}
          aria-label="메시지"
          value={draft}
          onChange={event => setDraft(event.target.value)}
          placeholder={placeholder}
          disabled={finished}
          maxLength={maxMessageLength}
          rows={1}
          onKeyDown={event => {
            if (event.key !== 'Enter' || event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229) return
            if (!event.shiftKey && !window.matchMedia('(pointer: coarse)').matches) {
              event.preventDefault()
              event.currentTarget.form?.requestSubmit()
            }
          }}
          className="my-3 field-sizing-content max-h-30 min-h-6 min-w-0 flex-1 resize-none bg-transparent p-0 text-base leading-6 text-ink caret-accent-ink outline-none placeholder:text-ink-muted disabled:opacity-50"
        />
        <button
          type="submit"
          aria-label="메시지 보내기"
          disabled={!canSend}
          onMouseDown={event => event.preventDefault()}
          className="group my-0.5 grid size-11 shrink-0 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-accent-ink"
        >
          <span className="grid size-9 place-items-center rounded-full bg-accent text-on-accent transition-colors group-disabled:bg-ink/10 group-disabled:text-ink-muted motion-reduce:transition-none">
            <ArrowUp aria-hidden strokeWidth={2.5} className="size-5" />
          </span>
        </button>
      </div>
    </form>
  )
}
