import type { Persona } from '@/types/persona'

export const personas: readonly Persona[] = [
  { id: 'persona-1', name: '게스트', intro: '말수가 적은 대학생', isDefault: true },
  { id: 'persona-2', name: '선우', intro: '새로 전학 온 2학년', isDefault: false },
]
