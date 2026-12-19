/** 대화 프로필: 채팅에서 캐릭터가 나를 누구로 대할지 정하는 설정. */
export type Persona = {
  readonly id: string
  readonly name: string
  readonly intro: string
  readonly isDefault: boolean
}
