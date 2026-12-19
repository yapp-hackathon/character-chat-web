export type Character = {
  readonly id: string
  readonly name: string
  readonly tagline: string
}

/** 상세 화면에 필요한 정보. Character 와 같은 id 로 가리킨다. */
export type CharacterDetail = {
  readonly characterId: string
  readonly intro: string
  readonly greeting: string
  readonly tags: readonly string[]
}

/** 캐릭터 묶음. 캐릭터는 객체를 복사하지 않고 id 로 가리킨다. */
export type CharacterCategory = {
  readonly id: string
  readonly label: string
  readonly characterIds: readonly string[]
}
