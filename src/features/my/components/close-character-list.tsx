import { getCharacter } from '@/data/characters'

import { closeCharacters } from '../close-characters-data'
import { SectionHeading } from './section-heading'

export function CloseCharacterList() {
  return (
    <section className="py-6">
      <SectionHeading title="친한 캐릭터" />
      {/* 화면 좌우 여백(px-5)을 넘겨 가장자리까지 스크롤되게 한다 */}
      <ul className="-mx-5 flex gap-3 overflow-x-auto px-5 [scrollbar-width:none]">
        {closeCharacters.map(({ characterId, affinity }) => {
          const character = getCharacter(characterId)
          if (!character) return null
          return (
            <li key={characterId} className="w-32 shrink-0">
              {/* 캐릭터 이미지가 생기면 이 타일을 이미지로 바꾼다 */}
              <div aria-hidden className="flex aspect-square items-center justify-center rounded-2xl bg-raised text-4xl font-bold text-accent-ink">
                {character.name.slice(0, 1)}
              </div>
              <p className="mt-2 font-medium">{character.name}</p>
              <p className="text-sm text-ink-muted">친밀도 {affinity}</p>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
