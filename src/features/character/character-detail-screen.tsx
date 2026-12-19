import { useParams } from 'react-router'

import { Screen } from '@/components/ui'
import { getCharacterTraits } from '@/data/character-traits'
import { getCharacter } from '@/data/characters'
import { useFakeLoading } from '@/data/fake-loading'
import { genres, getKeywordLabels, personalityTags } from '@/data/keywords'

import { getCharacterDetail } from './character-detail-data'
import { BackButton } from './components/back-button'
import { CharacterAbout } from './components/character-about'
import { CharacterDetailSkeleton } from './components/character-detail-skeleton'
import { CharacterHeadline } from './components/character-headline'
import { CharacterHero } from './components/character-hero'
import { ScenePreview } from './components/scene-preview'
import { StartChatBar } from './components/start-chat-bar'

/**
 * 캐릭터 상세. 위에서부터 큰 사진 → 이름 · 대화 수 · 태그 → 소개 → 프로필 → 첫 장면 미리보기 순이고,
 * "대화 시작"은 프레임 아래에 붙어 있다. 불러오는 동안(가짜 로딩)에는 같은 자리에 스켈레톤을 보여 준다.
 */
export function CharacterDetailScreen() {
  const { characterId = '' } = useParams()
  const loading = useFakeLoading(characterId)
  const character = getCharacter(characterId)
  const detail = getCharacterDetail(characterId)
  const traits = getCharacterTraits(characterId)
  // 태그는 온보딩 · 홈과 같은 키워드(장르 · 성격)의 이름으로 보여 준다.
  const tags = [
    ...getKeywordLabels(genres, traits?.genreIds ?? []),
    ...getKeywordLabels(personalityTags, traits?.tagIds ?? []),
  ]

  if (loading) {
    return (
      <Screen title="캐릭터 소개" headerLeading={<BackButton />}>
        <CharacterDetailSkeleton />
      </Screen>
    )
  }

  if (!character) {
    return (
      <Screen title="캐릭터 소개" headerLeading={<BackButton />}>
        <p className="py-16 text-center text-ink-muted">캐릭터를 찾을 수 없어요.</p>
      </Screen>
    )
  }

  return (
    <Screen title="캐릭터 소개" headerLeading={<BackButton />}>
      <div className="transition-opacity duration-300 motion-reduce:transition-none starting:opacity-0">
        <CharacterHero character={character} likeCount={detail?.likeCount} />
        <CharacterHeadline character={character} tags={tags} chatCount={detail?.chatCount} />
        {detail && <CharacterAbout detail={detail} />}
        {detail && <ScenePreview character={character} detail={detail} />}
      </div>
      <StartChatBar characterId={character.id} />
    </Screen>
  )
}
