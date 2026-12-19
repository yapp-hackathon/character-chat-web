import type { ArchiveItem, ArchiveKind } from '@/types/archive'

export const archiveKindLabels: Readonly<Record<ArchiveKind, string>> = {
  webtoon: '웹툰',
  'four-cut': '네컷',
}

/**
 * 보관함 예시. 지금 공개된 캐릭터가 루나뿐이라 전부 루나와 만든 것이고, 최근 것부터 놓는다.
 * 실제 웹툰 · 네컷이 저장되기 시작하면 이 배열 대신 그 목록을 돌려준다(썸네일은 imageUrl).
 */
export const archiveItems: readonly ArchiveItem[] = [
  { id: 'archive-9', kind: 'four-cut', title: '크리스마스 네컷', createdAt: '12월 19일' },
  { id: 'archive-8', kind: 'webtoon', title: '별똥별 떨어지던 밤', createdAt: '12월 18일' },
  { id: 'archive-7', kind: 'four-cut', title: '망원경 옆에서', createdAt: '12월 17일' },
  { id: 'archive-6', kind: 'webtoon', title: '천문대 옥상의 코코아', createdAt: '12월 15일' },
  { id: 'archive-5', kind: 'four-cut', title: '코코아 타임', createdAt: '12월 14일' },
  { id: 'archive-4', kind: 'webtoon', title: '목성이 잘 보이는 밤', createdAt: '12월 12일' },
  { id: 'archive-3', kind: 'four-cut', title: '천문대 앞에서', createdAt: '12월 10일' },
  { id: 'archive-2', kind: 'webtoon', title: '겨울 별자리 수업', createdAt: '12월 9일' },
  { id: 'archive-1', kind: 'four-cut', title: '루나와 첫 네컷', createdAt: '12월 8일' },
]
