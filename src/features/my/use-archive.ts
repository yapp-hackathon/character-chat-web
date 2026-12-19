import { useSyncExternalStore } from 'react'

import type { ArchiveItem } from '@/types/archive'

import { archiveItems } from './archive-data'

// 가짜 삭제. 남은 목록을 메모리에만 두므로 새로고침하면 처음 목록으로 돌아온다(시연을 되풀이하기 쉽다).
// 실제 저장소가 생기면 이 파일 안쪽만 바꾸고, 화면은 계속 useArchiveItems · deleteArchiveItems 만 쓴다.
let items = archiveItems
const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function useArchiveItems(): readonly ArchiveItem[] {
  return useSyncExternalStore(subscribe, () => items)
}

export function deleteArchiveItems(ids: ReadonlySet<string>) {
  items = items.filter(item => !ids.has(item.id))
  listeners.forEach(listener => listener())
}
