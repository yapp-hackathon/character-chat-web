import { isCharacterOpen } from '@/data/character-availability'
import type { Character } from '@/types/character'

import { CharacterCard } from './character-card'
import { CharacterCardSkeleton } from './character-card-skeleton'
import { ComingSoonCard } from './coming-soon-card'

type CharacterListProps = {
  readonly characters: readonly Character[]
  /** true 인 동안 목록 대신 스켈레톤을 보여 준다. */
  readonly loading: boolean
}

/** 불러오는 동안 보여 줄 빈 카드 수. 몇 개가 올지 모르는 상태를 흉내 내므로 결과 수와 맞추지 않는다. */
const skeletonCount = 6

/** 홈의 캐릭터 목록. 불러오는 중 → 스켈레톤, 끝나면 카드(없으면 안내)가 서서히 나타난다. 아직 열리지 않은 캐릭터는 COMING SOON 카드로 보여 준다. */
export function CharacterList({ characters, loading }: CharacterListProps) {
  if (loading) {
    return (
      <div aria-busy>
        <p role="status" className="sr-only">
          캐릭터를 불러오는 중이에요.
        </p>
        <ul aria-hidden className="grid animate-pulse grid-cols-2 gap-3 motion-reduce:animate-none">
          {Array.from({ length: skeletonCount }, (_, index) => (
            <CharacterCardSkeleton key={index} />
          ))}
        </ul>
      </div>
    )
  }

  if (characters.length === 0) {
    return <p className="py-16 text-center text-ink-muted">조건에 맞는 캐릭터가 아직 없어요.</p>
  }

  return (
    <ul className="grid grid-cols-2 gap-3 transition-opacity duration-300 motion-reduce:transition-none starting:opacity-0">
      {characters.map(character =>
        isCharacterOpen(character.id) ? (
          <CharacterCard key={character.id} character={character} />
        ) : (
          <ComingSoonCard key={character.id} character={character} />
        ),
      )}
    </ul>
  )
}
