export type CreditPack = {
  readonly id: string
  readonly credits: number
  /** 충전하면 같이 주는 보너스 크레딧. */
  readonly bonus: number
  /** 원. */
  readonly price: number
  readonly tag?: string
}
