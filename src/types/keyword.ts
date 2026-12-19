/** 장르 · 성격처럼 캐릭터에 붙고, 사용자가 취향으로 고르는 낱말. */
export type Keyword = {
  readonly id: string
  readonly label: string
}

/** 키워드 묶음 하나(장르 · 성격). 사용자는 max 개까지 고를 수 있다. */
export type KeywordGroup = {
  readonly id: string
  readonly label: string
  readonly max: number
  readonly options: readonly Keyword[]
}
