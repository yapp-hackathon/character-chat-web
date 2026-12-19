import { getCharacterTraits } from '@/data/character-traits'

type CardReaction = {
  /** 카드에 반응할 때(engaged) 사진에 붙는 Tailwind 클래스. 성격에 맞는 움직임과 빠르기를 정한다. */
  readonly motion: string
  /** 사진 아래에 떠오르는 한마디. */
  readonly line: string
}

/**
 * 성격(data/keywords.ts 의 personalityTags id) → 카드 반응.
 * 움직임은 성격을 한눈에 알 수 있게 서로 다르게 잡았다: 다가오는지 · 고개를 돌리는지 · 빠른지 · 느린지.
 * 한마디는 임시 문구다. 클래스는 Tailwind 가 찾을 수 있게 완성된 문자열로 적는다(조립하지 않는다).
 */
const reactions: Readonly<Record<string, CardReaction>> = {
  // 다정함: 반갑게 가까이 다가온다
  kind: { motion: 'duration-600 ease-spring engaged:scale-110', line: '기다리고 있었어요.' },
  // 츤데레: 고개를 살짝 돌린다
  tsundere: { motion: 'duration-300 ease-out engaged:translate-x-2 engaged:-rotate-3 engaged:scale-105', line: '…딱히 기다린 건 아니거든.' },
  // 무뚝뚝: 느리게, 아주 조금만 움직인다
  blunt: { motion: 'duration-1000 ease-out engaged:scale-[1.03]', line: '…왔어요?' },
  // 수다쟁이: 들썩이며 튀어 오른다
  chatty: { motion: 'duration-300 ease-spring engaged:-translate-y-2 engaged:rotate-2 engaged:scale-110', line: '왔다! 나 할 말 진짜 많아!' },
  // 장난꾸러기: 크게 기우뚱한다
  playful: { motion: 'duration-600 ease-spring engaged:rotate-6 engaged:scale-110', line: '오, 나랑 놀 거죠?' },
  // 차분함: 천천히 다가온다
  calm: { motion: 'duration-1000 ease-out engaged:scale-105', line: '천천히 얘기해요.' },
  // 논리적: 군더더기 없이 또렷하게 당겨진다
  logical: { motion: 'duration-200 ease-linear engaged:scale-110', line: '무슨 일인지 말해 봐요.' },
  // 자유로움: 비스듬히 흘러간다
  free: { motion: 'duration-1000 ease-out engaged:translate-x-2 engaged:-translate-y-2 engaged:rotate-3 engaged:scale-110', line: '어디든 같이 가요.' },
  // 승부욕: 순식간에 훅 들이댄다
  competitive: { motion: 'duration-150 ease-out engaged:scale-125', line: '이번엔 절대 안 져요.' },
  // 위로: 살며시 내려앉는다
  comfort: { motion: 'duration-1000 ease-out engaged:translate-y-1 engaged:scale-105', line: '오늘 하루 어땠어요?' },
}

const defaultReaction: CardReaction = { motion: 'duration-600 ease-out engaged:scale-105', line: '안녕하세요.' }

/** 캐릭터의 대표 성격(tagIds 의 첫 번째)에 맞는 카드 반응. 성격이 없으면 기본 반응이다. */
export function getCardReaction(characterId: string) {
  const personalityId = getCharacterTraits(characterId)?.tagIds[0]
  return (personalityId && reactions[personalityId]) || defaultReaction
}
