/** 배너 종류에 따라 말머리 아이콘이 달라진다. */
export type BannerKind = 'event' | 'character' | 'goods'

/** 홈 위쪽에서 넘겨 보는 소식 한 장(이벤트 · 핫한 캐릭터 · 굿즈 …). */
export type Banner = {
  readonly id: string
  readonly kind: BannerKind
  /** 왼쪽에 문구를 올릴 수 있는 가로형 배경 그림. */
  readonly imageUrl: string
  /** 제목 위에 작게 붙는 말머리. */
  readonly label: string
  readonly title: string
  readonly description: string
  /** 캐릭터를 소개하는 배너면 그 캐릭터의 id. 누르면 상세로 간다. 없으면 아직 갈 곳이 없는 배너다. */
  readonly characterId?: string
}
