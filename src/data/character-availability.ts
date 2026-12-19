/**
 * 지금 대화할 수 있는 캐릭터. 시연 시나리오가 준비된 캐릭터만 연다.
 * 여기에 없는 캐릭터는 홈에서 "COMING SOON" 카드로 보이고, 상세의 "대화 시작"도 잠긴다.
 * 캐릭터를 열려면 이 배열에 id 를 넣는다.
 */
const openCharacterIds: readonly string[] = ['luna']

export function isCharacterOpen(characterId: string) {
  return openCharacterIds.includes(characterId)
}
