export type Character = {
  readonly id: string
  readonly name: string
  readonly tagline: string
  /** 캐릭터 사진 주소. 아직 없는 캐릭터는 화면이 이니셜로 대신한다. */
  readonly imageUrl?: string
}

/** 상세 화면에 필요한 정보. Character 와 같은 id 로 가리킨다. */
export type CharacterDetail = {
  readonly characterId: string
  readonly intro: string
  readonly greeting: string
}

/** 'none' 은 성별이 없는 캐릭터(동물 등)다. 어떤 취향을 골라도 추천에 남는다. */
export type CharacterGender = 'female' | 'male' | 'none'

/** 추천 · 필터에 쓰는 특성. genreIds · tagIds 는 data/keywords.ts 의 id 를 가리킨다. */
export type CharacterTraits = {
  readonly characterId: string
  readonly gender: CharacterGender
  readonly genreIds: readonly string[]
  readonly tagIds: readonly string[]
}
