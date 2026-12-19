import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

import type { CharacterExpression } from '@/types/chat'

type ChatCharacterProps = {
  readonly name: string
  readonly expression: CharacterExpression
}

export function ChatCharacter({ name, expression }: ChatCharacterProps) {
  const [stage] = useState(() => document.createElement('div'))
  useEffect(() => {
    document.getElementById('chat-character-stage')?.appendChild(stage)
    return () => stage.remove()
  }, [stage])
  const label = expression === 'happy' ? '미소' : expression === 'surprised' ? '놀람' : '평온'
  const portrait = (
    <figure className="flex items-center gap-3 xl:flex-col xl:gap-5">
      <img src={`/characters/${expression}.svg`} alt={`${name}의 ${label} 표정 임시 일러스트`} className="h-20 w-16 object-contain xl:h-80 xl:w-64" />
      <figcaption className="text-sm text-ink-muted"><span className="font-semibold text-ink">{name}</span> · {label}<span className="mt-1 block text-xs">임시 캐릭터 일러스트</span></figcaption>
    </figure>
  )

  return (
    <>
      <div className="mb-5 rounded-2xl border border-line bg-raised px-4 py-2 xl:hidden">{portrait}</div>
      {createPortal(portrait, stage)}
    </>
  )
}
