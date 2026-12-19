import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

import { characterExpressions } from '@/data/character-expressions'

import type { CharacterExpression } from '@/types/chat'

type ChatCharacterProps = {
  readonly name: string
  readonly expression: CharacterExpression
  readonly activeContent?: string
}

export function ChatCharacter({ name, expression, activeContent }: ChatCharacterProps) {
  const [stage] = useState(() => document.createElement('div'))
  useEffect(() => {
    document.getElementById('chat-character-stage')?.appendChild(stage)
    return () => stage.remove()
  }, [stage])
  const { label, imageSrc } = characterExpressions[expression]
  const portrait = (
    <figure className="flex flex-col items-center gap-3 xl:w-72 xl:gap-5">
      <figcaption className="w-full rounded-2xl border border-line bg-raised p-4 text-left">
        <p className="text-xs text-ink-muted">스크롤 위치에 따른 캐릭터 상태</p>
        <p role="status" className="mt-2 font-semibold text-ink">{name} · <span className="text-accent-ink">{label}</span> <span className="text-xs font-normal text-ink-muted">({expression})</span></p>
        <p className="mt-3 text-xs text-ink-muted">기준 AI 대사</p>
        <p className="mt-1 line-clamp-3 h-18 text-sm leading-6 text-ink">{activeContent || '대사를 기다리고 있어요.'}</p>
      </figcaption>
      <img src={imageSrc} alt={`${name}의 ${label} 상태 임시 일러스트`} className="h-20 w-16 object-contain xl:h-80 xl:w-64" />
      <p className="text-xs text-ink-muted">임시 캐릭터 일러스트</p>
    </figure>
  )

  return (
    <>
      <div className="mb-5 rounded-2xl border border-line bg-raised px-4 py-2 xl:hidden">{portrait}</div>
      {createPortal(portrait, stage)}
    </>
  )
}
