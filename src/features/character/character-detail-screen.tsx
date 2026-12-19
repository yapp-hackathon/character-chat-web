import { useParams } from 'react-router'

import { Screen } from '@/components/ui'
import { getCharacterTraits } from '@/data/character-traits'
import { getCharacter } from '@/data/characters'
import { genres, getKeywordLabels, personalityTags } from '@/data/keywords'

import { getCharacterDetail } from './character-detail-data'
import { BackButton } from './components/back-button'
import { CharacterAbout } from './components/character-about'
import { CharacterProfile } from './components/character-profile'
import { StartChatBar } from './components/start-chat-bar'

export function CharacterDetailScreen() {
  const { characterId = '' } = useParams()
  const character = getCharacter(characterId)
  const detail = getCharacterDetail(characterId)
  const traits = getCharacterTraits(characterId)
  // 태그는 온보딩 · 홈과 같은 키워드(장르 · 성격)의 이름으로 보여 준다.
  const tags = [
    ...getKeywordLabels(genres, traits?.genreIds ?? []),
    ...getKeywordLabels(personalityTags, traits?.tagIds ?? []),
  ]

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
      <CharacterProfile character={character} tags={tags} />
      {detail && <CharacterAbout detail={detail} />}
      <StartChatBar characterId={character.id} />
    </Screen>
  )
}
