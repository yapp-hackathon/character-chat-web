import { useEffect, useRef, useState } from 'react'

import type { ChatMessage } from '@/types/chat'

export function useScrollExpression(messages: readonly ChatMessage[]) {
  const listRef = useRef<HTMLOListElement>(null)
  const endRef = useRef<HTMLDivElement>(null)
  const [activeId, setActiveId] = useState<string | null>(null)
  const initialUserCount = messages.filter(message => message.role === 'user').length
  const userCountRef = useRef(initialUserCount)
  const followRef = useRef(initialUserCount > 0)
  const scheduleRef = useRef<() => void>(() => {})

  useEffect(() => {
    const list = listRef.current
    const viewport = list?.closest('main')
    if (!list || !viewport) return
    let frame = 0
    function update() {
      frame = 0
      if (!list || !viewport) return
      const bounds = viewport.getBoundingClientRect()
      const center = bounds.top + bounds.height / 2
      const elements = [...list.querySelectorAll<HTMLElement>('[data-character-message-id]')]
      let closest: HTMLElement | undefined
      let distance = Infinity
      for (const element of elements) {
        const rect = element.getBoundingClientRect()
        const next = center < rect.top ? rect.top - center : center > rect.bottom ? center - rect.bottom : 0
        if (next < distance) { closest = element; distance = next }
      }
      setActiveId(closest?.dataset.characterMessageId ?? null)
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update) }
    function onScroll() {
      if (!viewport) return
      followRef.current = viewport.scrollHeight - viewport.scrollTop - viewport.clientHeight < 64
      schedule()
    }
    scheduleRef.current = schedule
    viewport.addEventListener('scroll', onScroll, { passive: true })
    const observer = new ResizeObserver(schedule)
    observer.observe(list)
    observer.observe(viewport)
    schedule()
    return () => {
      cancelAnimationFrame(frame)
      viewport.removeEventListener('scroll', onScroll)
      observer.disconnect()
      scheduleRef.current = () => {}
    }
  }, [])

  useEffect(() => {
    const userCount = messages.filter(message => message.role === 'user').length
    if (userCount !== userCountRef.current) followRef.current = userCount > userCountRef.current
    userCountRef.current = userCount
    if (followRef.current) endRef.current?.scrollIntoView({ block: 'end' })
    scheduleRef.current()
  }, [messages])

  const activeMessage = messages.find(message => message.id === activeId && message.role === 'character')
    ?? messages.find(message => message.role === 'character')
  return { listRef, endRef, activeMessage }
}
