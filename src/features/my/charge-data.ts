import type { CreditPack } from '@/types/credit-pack'

/** 충전 화면에 들어왔을 때 골라져 있는 상품. */
export const defaultCreditPack: CreditPack = { id: 'pack-600', credits: 600, bonus: 100, price: 19000, tag: '추천' }

// 시연용 가짜 상품. 많이 살수록 보너스 비율이 커진다.
/** 무료 선물로 주는 크레딧 수. */
export const giftCredits = 30

export const creditPacks: readonly CreditPack[] = [
  { id: 'pack-50', credits: 50, bonus: 0, price: 1900 },
  { id: 'pack-120', credits: 120, bonus: 10, price: 4400 },
  { id: 'pack-300', credits: 300, bonus: 40, price: 9900 },
  defaultCreditPack,
  { id: 'pack-1500', credits: 1500, bonus: 350, price: 44000 },
  { id: 'pack-3000', credits: 3000, bonus: 900, price: 79000 },
]
