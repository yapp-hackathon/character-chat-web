import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { Plus } from 'lucide-react'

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
      className="relative mb-0.5 shrink-0"
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false) }}
      onKeyDown={event => {
        if (event.key === 'Escape' && open) {
          event.preventDefault()
          setOpen(false)
          buttonRef.current?.focus()
        }
      }}
    >
      <button ref={buttonRef} type="button" aria-label={open ? '추가 기능 닫기' : '추가 기능 열기'} title="추가 기능" aria-expanded={open} aria-controls={open ? panelId : undefined} onClick={() => setOpen(current => !current)} className={`flex size-11 items-center justify-center rounded-full bg-raised transition-colors focus-visible:outline-2 focus-visible:outline-accent-ink motion-reduce:transition-none ${open ? 'text-accent-ink' : 'text-ink-muted hover:bg-ink/10 hover:text-ink'}`}>
        <Plus aria-hidden className={`size-6 transition-transform duration-200 motion-reduce:transition-none ${open ? 'rotate-45' : ''}`} />
      </button>
      {open && <div id={panelId} role="group" aria-label="추가 기능" className="absolute bottom-full left-0 z-30 mb-3 w-52 rounded-2xl border border-line bg-raised p-3 shadow-lg">{children}</div>}
    </div>
  )
}
