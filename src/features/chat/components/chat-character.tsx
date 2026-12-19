import expressionsUrl from '@/assets/stage-expressions.webp'
import { characterExpressions } from '@/data/character-expressions'
import { useStageExpression } from '@/stores/stage-expression'

export function ChatCharacter({ name }: { readonly name: string }) {
  const expression = useStageExpression()
  const { label, crop } = characterExpressions[expression ?? 'smile']
  return (
    <img src={expressionsUrl} alt={`${name}의 ${label} 표정`} className={`size-11 shrink-0 rounded-full bg-raised object-cover xl:hidden ${crop}`} />
  )
}
