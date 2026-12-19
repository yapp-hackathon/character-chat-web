import { useSyncExternalStore } from 'react'

import { chatRooms } from '@/data/chat-rooms'
import type { ChatSession } from '@/types/chat'
import type { ChatFailure } from '@/types/chat-api'

type RoomState = {
  readonly session?: ChatSession
  readonly request?: AbortController
  readonly failure?: ChatFailure
  readonly saveFailed?: boolean
  readonly unreadId: string | null
}

// 요청은 채팅 화면을 떠나도 이어진다. 새로고침 후에는 전송 중이던 문장을 재시도할 수 있다.
const states = new Map<string, RoomState>()
const listeners = new Set<() => void>()
const unreadKey = (roomId: string) => `character-chat:unread:${roomId}`

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

export function getRoomState(roomId: string): RoomState {
  const current = states.get(roomId)
  if (current) return current
  let unreadId = null
  try { unreadId = localStorage.getItem(unreadKey(roomId)) } catch { /* 웹뷰 저장소가 없으면 메모리만 쓴다. */ }
  const initial = { unreadId }
  states.set(roomId, initial)
  return initial
}

export function updateRoomState(roomId: string, patch: Partial<RoomState>) {
  const current = getRoomState(roomId)
  const next = { ...current, ...patch }
  states.set(roomId, next)
  if (next.unreadId !== current.unreadId) {
    try {
      if (next.unreadId) localStorage.setItem(unreadKey(roomId), next.unreadId)
      else localStorage.removeItem(unreadKey(roomId))
    } catch { /* 이 탭에서만 읽음 상태를 유지한다. */ }
  }
  listeners.forEach(listener => listener())
}

export function useRoomState(roomId: string) {
  return useSyncExternalStore(subscribe, () => getRoomState(roomId))
}

export function useHasUnreadChat() {
  return useSyncExternalStore(subscribe, () => chatRooms.some(room => !!getRoomState(room.id).unreadId))
}

export function markReplyRead(roomId: string, messageId: string | undefined) {
  if (messageId && getRoomState(roomId).unreadId === messageId) updateRoomState(roomId, { unreadId: null })
}
