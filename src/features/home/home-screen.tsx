import { Screen } from '@/components/ui'
import { characters } from '@/data/characters'

import { CharacterCard } from './components/character-card'

export function HomeScreen() {
  return (
    <Screen title="홈">
      <ul className="grid grid-cols-2 gap-3">
        {characters.map(character => (
          <CharacterCard key={character.id} character={character} />
        ))}
      </ul>
    </Screen>
  )
}
