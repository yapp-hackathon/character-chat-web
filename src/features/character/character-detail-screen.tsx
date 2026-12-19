import { useParams } from 'react-router'

import { Screen } from '@/components/ui'
import { getCharacter } from '@/data/characters'

import { getCharacterDetail } from './character-detail-data'
import { BackButton } from './components/back-button'
import { CharacterAbout } from './components/character-about'
import { CharacterProfile } from './components/character-profile'
import { StartChatBar } from './components/start-chat-bar'

export function CharacterDetailScreen() {
  const { characterId = '' } = useParams()
  const character = getCharacter(characterId)
  const detail = getCharacterDetail(characterId)

  if (!character) {
    return (
      <Screen title="캐릭터 소개">
        <BackButton />
        <p className="py-16 text-center text-ink-muted">캐릭터를 찾을 수 없어요.</p>
      </Screen>
    )
  }

  return (
    <Screen title="캐릭터 소개">
      <BackButton />
      <CharacterProfile character={character} tags={detail?.tags ?? []} />
      {detail && <CharacterAbout detail={detail} />}
      <StartChatBar characterId={character.id} />
    </Screen>
  )
}
