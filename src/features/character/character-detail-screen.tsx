import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'

import { Screen } from '@/components/ui'
import { isCharacterOpen } from '@/data/character-availability'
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

/** "대화 시작"을 누른 뒤 채팅방으로 넘어가기까지의 시간(ms). 사진으로 다가가며 화면이 어두워지는 동안이다. */
const enterMs = 450

/**
 * 캐릭터 상세. 위에서부터 큰 사진 → 이름 · 대화 수 · 태그 → 소개 → 프로필 → 첫 장면 미리보기 순이고,
 * "대화 시작"은 프레임 아래에 붙어 있다. 처음 불러오는 동안(가짜 로딩)에는 같은 자리에 스켈레톤을 보여 준다.
 * "대화 시작"을 누르면 사진으로 다가가며 어두워진 뒤 채팅방으로 넘어간다(채팅방은 첫 장면 타이틀 카드로 이어 받는다).
 */
export function CharacterDetailScreen() {
  const { characterId = '' } = useParams()
  // 캐릭터마다가 아니라 상세 화면을 처음 열 때 한 번만 건다.
  const loading = useFakeLoading('character-detail')
  const navigate = useNavigate()
  // 진입 연출 중이면 갈 채팅방 주소가 들어 있다.
  const [enteringPath, setEnteringPath] = useState<string | null>(null)
  useEffect(() => {
    if (!enteringPath) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = window.setTimeout(() => navigate(enteringPath, { viewTransition: true }), reduced ? 0 : enterMs)
    return () => window.clearTimeout(timer)
  }, [enteringPath, navigate])
  const character = getCharacter(characterId)
  const detail = getCharacterDetail(characterId)
  const isOpen = isCharacterOpen(characterId)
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
        <CharacterHero character={character} likeCount={isOpen ? detail?.likeCount : undefined} zooming={enteringPath !== null} />
        <CharacterHeadline character={character} tags={tags} chatCount={isOpen ? detail?.chatCount : undefined} />
        {detail && <CharacterAbout detail={detail} />}
        {detail && <ScenePreview character={character} detail={detail} />}
      </div>
      <StartChatBar characterId={character.id} onStart={setEnteringPath} />
      {/* 진입 연출의 암전. 프레임 전체를 바탕색으로 덮어, 같은 바탕색인 채팅방의 타이틀 카드로 끊김 없이 이어진다. */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 z-30 bg-surface transition-opacity duration-400 ease-in motion-reduce:transition-none ${enteringPath ? 'opacity-100' : 'opacity-0'}`}
      />
    </Screen>
  )
}
