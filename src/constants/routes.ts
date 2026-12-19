/** 탭이 아닌 화면으로 가는 경로. 화면에서는 경로 문자열을 직접 적지 않고 이 함수를 쓴다. */
export function characterDetailPath(characterId: string) {
  return `/character/${characterId}`
}

/** 채팅방 경로. 캐릭터 id 가 아니라 채팅방 id(data/chat-rooms.ts 의 ChatRoom.id)를 받는다. */
export function chatRoomPath(roomId: string) {
  return `/chat/${roomId}`
}

export function photoBoothPath(roomId: string) {
  return `/chat/${roomId}/photo-booth`
}

export function webtoonPath(webtoonId: string) {
  return `/webtoon/${webtoonId}`
}

/** 크레딧 충전 화면. */
export const chargePath = '/my/charge'

/** 보관함(만든 웹툰 · 네컷). */
export const archivePath = '/my/archive'

/** 충전 화면의 "무료로 받기" 탭(크리스마스 선물). 홈의 이벤트 배너가 여기로 보낸다. */
export const freeGiftPath = `${chargePath}?tab=free`

export function chatArchivePath(roomId: string) {
  return `/chat/${roomId}/archive`
}

export function archivedPhotoPath(roomId: string, photoId: string) {
  return `${chatArchivePath(roomId)}/photos/${photoId}`
}
