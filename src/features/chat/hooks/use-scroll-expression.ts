import { useLayoutEffect, useRef } from 'react'

import { normalizeCharacterExpression } from '@/data/character-expressions'
import { markReplyRead } from '@/stores/chat-inbox'
import { setStageExpression } from '@/stores/stage-expression'
import type { ChatMessage } from '@/types/chat'

export function useScrollExpression(roomId: string, messages: readonly ChatMessage[], waiting: boolean) {
  const listRef = useRef<HTMLOListElement>(null)
  const bubbles = useRef<NodeListOf<HTMLElement> | null>(null)
  const follow = useRef(messages.some(message => message.role === 'user'))
  const schedule = useRef(() => {})
  const last = messages.at(-1)

  useLayoutEffect(() => {
    const list = listRef.current
    const viewport = list?.closest('main')
    if (!list || !viewport) return
    let frame = 0
    const distanceToEnd = () => viewport.scrollHeight - viewport.scrollTop - viewport.clientHeight
    function update() {
      frame = 0
      if (!list || !viewport) return
      const elements = bubbles.current
      if (!elements?.length) return
      if (distanceToEnd() < 24) {
        const latest = elements[elements.length - 1].dataset
        if (document.visibilityState === 'visible') markReplyRead(roomId, latest.messageId)
        setStageExpression(normalizeCharacterExpression(latest.expression) ?? 'smile')
        return
      }
      // 중앙선에 걸친 대사나 바로 위아래 대사만 측정한다.
      const center = viewport.getBoundingClientRect().top + viewport.clientHeight / 2
      let low = 0
      let high = elements.length - 1
      while (low < high) {
        const mid = Math.floor((low + high) / 2)
        if (elements[mid].getBoundingClientRect().bottom < center) low = mid + 1
        else high = mid
      }
      const previous = elements[low - 1]
      const next = elements[low]
      const closer = previous && center - previous.getBoundingClientRect().bottom < next.getBoundingClientRect().top - center
        ? previous : next
      setStageExpression(normalizeCharacterExpression(closer.dataset.expression) ?? 'smile')
    }
    function requestUpdate() { if (!frame) frame = requestAnimationFrame(update) }
    function onScroll() {
      follow.current = distanceToEnd() < 24
      requestUpdate()
    }
    schedule.current = requestUpdate
    viewport.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('visibilitychange', requestUpdate)
    let height = viewport.clientHeight
    const observer = new ResizeObserver(() => {
      // 입력창이 여러 줄로 늘거나 키보드가 열릴 때에도 마지막 대사가 가려지지 않게 한다.
      if (height !== viewport.clientHeight && follow.current) viewport.scrollTop = viewport.scrollHeight
      height = viewport.clientHeight
      requestUpdate()
    })
    observer.observe(list)
    observer.observe(viewport)
    return () => {
      cancelAnimationFrame(frame)
      viewport.removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', requestUpdate)
      observer.disconnect()
      setStageExpression(null)
    }
  }, [roomId])

  useLayoutEffect(() => {
    const list = listRef.current
    const viewport = list?.closest('main')
    if (!list || !viewport) return
    bubbles.current = list.querySelectorAll<HTMLElement>('[data-expression]')
    if (waiting && last?.role === 'user') follow.current = true
    // 새 말풍선에만 맞춘다. 앞 대화를 읽는 중에는 스크롤 위치를 건드리지 않는다.
    if (follow.current) viewport.scrollTop = viewport.scrollHeight
    schedule.current()
  }, [last?.id, last?.role, waiting])

  return listRef
}
