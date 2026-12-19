import { Link } from 'react-router'

import { Avatar } from '@/components/ui'
import { characterDetailPath } from '@/constants/routes'
import type { Character } from '@/types/character'

/** 누르면 캐릭터 상세로 간다. */
export function CharacterCard({ character }: { readonly character: Character }) {
  return (
    <li>
      <Link
        to={characterDetailPath(character.id)}
        className="flex h-full flex-col gap-3 rounded-2xl border border-line p-4 outline-none focus-visible:ring-2 focus-visible:ring-accent-ink"
      >
        <Avatar name={character.name} />
        <div>
          <p className="font-semibold">{character.name}</p>
          <p className="mt-1 text-sm text-ink-muted">{character.tagline}</p>
        </div>
      </Link>
    </li>
  )
}
