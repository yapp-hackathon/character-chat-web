import { Avatar } from '@/components/ui'
import type { Character } from '@/types/character'

export function CharacterCard({ character }: { readonly character: Character }) {
  return (
    <li className="flex flex-col gap-3 rounded-2xl border border-neutral-200 p-4">
      <Avatar name={character.name} />
      <div>
        <p className="font-semibold">{character.name}</p>
        <p className="mt-1 text-sm text-neutral-500">{character.tagline}</p>
      </div>
    </li>
  )
}
