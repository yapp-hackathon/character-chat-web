import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { Plug } from 'lucide-react'

export function ChatPlugins({ children }: { readonly children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelId = useId()

  useEffect(() => {
    if (!open) return
    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', closeOutside)
    return () => document.removeEventListener('pointerdown', closeOutside)
  }, [open])

  return (
    <div
      ref={containerRef}
      className="relative shrink-0"
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false) }}
      onKeyDown={event => {
        if (event.key === 'Escape' && open) {
          event.preventDefault()
          setOpen(false)
          buttonRef.current?.focus()
        }
      }}
    >
      <button ref={buttonRef} type="button" aria-label="채팅 플러그인" title="채팅 플러그인" aria-expanded={open} aria-controls={open ? panelId : undefined} onClick={() => setOpen(current => !current)} className={`rounded-xl p-3 focus-visible:outline-2 focus-visible:outline-accent-ink ${open ? 'bg-surface text-accent-ink' : 'text-ink-muted hover:bg-surface hover:text-ink'}`}>
        <Plug aria-hidden className="size-5" />
      </button>
      {open && <div id={panelId} role="group" aria-label="채팅 플러그인" className="absolute bottom-full left-0 z-30 mb-4 w-56 rounded-2xl border border-line bg-raised p-3 shadow-lg">{children}</div>}
    </div>
  )
}
