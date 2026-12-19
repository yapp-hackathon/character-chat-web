/** 보관함에 쌓이는 것의 종류: 대화로 만든 웹툰, 캐릭터와 찍은 네컷 사진. */
export type ArchiveKind = 'webtoon' | 'four-cut'

export type ArchiveFilter = 'all' | ArchiveKind

export type ArchiveItem = {
  readonly id: string
  readonly roomId: string
  readonly kind: ArchiveKind
  readonly title: string
  /** 화면에 그대로 보여 줄 만든 날. */
  readonly createdAt: string
  /** 썸네일 주소. 아직 없으면 화면이 종류별 자리 그림으로 대신한다. */
  readonly imageUrl?: string
}
