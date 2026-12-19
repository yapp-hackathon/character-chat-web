/** 배너가 알리는 것의 종류. 말머리 아이콘과 오른쪽 그림이 종류에 따라 달라진다. */
export type BannerKind = 'event' | 'character' | 'goods' | 'feature'

/** 홈 위쪽에서 넘겨 보는 소식 한 장(이벤트 · 핫한 캐릭터 · 굿즈 …). */
export type Banner = {
  readonly id: string
  readonly kind: BannerKind
  /** 제목 위에 작게 붙는 말머리. */
  readonly label: string
  readonly title: string
  readonly description: string
  /** 캐릭터를 소개하는 배너면 그 캐릭터의 id. 열려 있는 캐릭터면 누를 때 상세로 간다. */
  readonly characterId?: string
  /** 누르면 갈 경로(이벤트 화면 등). characterId 보다 먼저 쓴다. 둘 다 없으면 아직 갈 곳이 없는 배너다. */
  readonly to?: string
  /** 카드 바탕의 꾸밈. night 는 별이 뜬 겨울 밤하늘(루나), holiday 는 전구 줄과 눈이 있는 크리스마스(키링)다. 없으면 종류별 색을 쓴다. */
  readonly theme?: 'night' | 'holiday'
  /** 오른쪽 그림 자리에 쓸 그림 파일 주소(배경이 투명한 것). 캐릭터 배너가 아닐 때만 쓴다. */
  readonly imageUrl?: string
  /** 누를 수 있는 배너 아래쪽에 붙는 짧은 안내(예: '무료 크레딧 받기'). */
  readonly cta?: string
  /** 카드 전체에 까는 바탕 그림(카드와 같은 420×378 비율) 파일 주소. 있으면 종류별 색 · 꾸밈 · 가운데 그림 대신 이 그림을 깔고 글자를 아래에 얹는다. */
  readonly coverUrl?: string
}
