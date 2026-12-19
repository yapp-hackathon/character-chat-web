import type { CharacterExpression } from '@/types/chat'

// 실제 표정 이미지 연결 전까지 기존 임시 일러스트를 사용한다.
export const characterExpressions: Readonly<Record<CharacterExpression, { readonly label: string; readonly imageSrc: string }>> = {
  smile: { label: '미소', imageSrc: '/characters/calm.svg' },
  wink: { label: '윙크', imageSrc: '/characters/happy.svg' },
  beaming: { label: '활짝', imageSrc: '/characters/happy.svg' },
  surprised: { label: '깜짝', imageSrc: '/characters/surprised.svg' },
  pout: { label: '삐침', imageSrc: '/characters/calm.svg' },
}

export function normalizeCharacterExpression(value: unknown): CharacterExpression | undefined {
  if (value === 'calm') return 'smile'
  if (value === 'happy') return 'beaming'
  return typeof value === 'string' && Object.hasOwn(characterExpressions, value) ? value as CharacterExpression : undefined
}
