/** 탭이 아닌 화면으로 가는 경로. 화면에서는 경로 문자열을 직접 적지 않고 이 함수를 쓴다. */
export function characterDetailPath(characterId: string) {
  return `/character/${characterId}`
}

/** 채팅방 경로. 채팅방 화면이 생기기 전의 임시 값이라, 정해지면 여기 한 곳만 고친다. */
export function chatRoomPath(characterId: string) {
  return `/chat/${characterId}`
}

export function webtoonPath(webtoonId: string) {
  return `/webtoon/${webtoonId}`
}
