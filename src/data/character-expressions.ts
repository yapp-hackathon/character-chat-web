import type { CharacterExpression } from '@/types/chat'

// 홈 전신과 채팅방 프로필이 함께 쓰는 표정 시트의 왼쪽부터 순서대로.
export const characterExpressions = {
  smile: { label: '미소', eyes: 'smile', crop: 'object-left', blinkMs: 120 },
  wink: { label: '윙크', eyes: 'wink', crop: 'object-[25%_center]', blinkMs: 105 },
  beaming: { label: '활짝', eyes: null, crop: 'object-center', blinkMs: 0 },
  surprised: { label: '깜짝', eyes: 'surprised', crop: 'object-[75%_center]', blinkMs: 80 },
  pout: { label: '삐침', eyes: 'pout', crop: 'object-right', blinkMs: 160 },
} as const

export function normalizeCharacterExpression(value: unknown): CharacterExpression | undefined {
  if (value === 'calm') return 'smile'
  if (value === 'happy') return 'beaming'
  return typeof value === 'string' && Object.hasOwn(characterExpressions, value) ? value as CharacterExpression : undefined
}
