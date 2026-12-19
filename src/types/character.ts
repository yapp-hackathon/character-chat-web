export type Character = {
  readonly id: string
  readonly name: string
  readonly tagline: string
  /** 캐릭터 사진 주소. 아직 없는 캐릭터는 화면이 이니셜로 대신한다. */
  readonly imageUrl?: string
}

/** 상세의 프로필 표 한 줄(나이 · 직업 …). */
export type CharacterFact = {
  readonly label: string
  readonly value: string
}

/** 상세 화면에 필요한 정보. Character 와 같은 id 로 가리킨다. */
export type CharacterDetail = {
  readonly characterId: string
  readonly intro: string
  /** 프로필 표에 순서대로 보여 줄 항목. */
  readonly facts: readonly CharacterFact[]
  /** 첫 장면의 지문. 대화를 시작하면 어떤 상황인지 미리 보여 준다. */
  readonly scene: string
  /** 첫 장면에서 캐릭터가 먼저 건네는 말. */
  readonly greeting: string
  /** 지금까지 오간 대화 수. */
  readonly chatCount: number
  readonly likeCount: number
}

/** 'none' 은 성별이 없는 캐릭터(동물 등)다. 상대 성별을 지정하지 않았을 때만 추천한다. */
export type CharacterGender = 'female' | 'male' | 'none'

/** 추천 · 필터에 쓰는 특성. genreIds · tagIds 는 data/keywords.ts 의 id 를 가리킨다. */
export type CharacterTraits = {
  readonly characterId: string
  readonly gender: CharacterGender
  readonly genreIds: readonly string[]
  readonly tagIds: readonly string[]
}
