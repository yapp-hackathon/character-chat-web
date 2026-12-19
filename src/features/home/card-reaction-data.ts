import { getCharacterTraits } from '@/data/character-traits'

/** 추천 순서나 대표 성격이 바뀌어도 사진과 같은 캐릭터의 대사를 보여 준다. */
const lines: Readonly<Record<string, string>> = {
  luna: '저 별, 보여요?',
  kai: '…늘 마시던 걸로?',
  momo: '왔다! 내 얘기 들어 봐!',
  sera: '표정이 힌트네요.',
  dain: '오늘의 신청곡은요?',
  rio: '첫차, 같이 탈래요?',
  haru: '얘 이름, 같이 지어요.',
  jun: '딱 한 판만 더. 진짜로!',
}

/** 사진의 움직임은 대표 성격을 따른다. Tailwind가 찾도록 클래스는 완성된 문자열로 적는다. */
const motions: Readonly<Record<string, string>> = {
  // 다정함: 반갑게 가까이 다가온다
  kind: 'duration-600 ease-spring engaged:scale-110',
  // 츤데레: 고개를 살짝 돌린다
  tsundere: 'duration-300 ease-out engaged:translate-x-2 engaged:-rotate-3 engaged:scale-105',
  // 무뚝뚝: 느리게, 아주 조금만 움직인다
  blunt: 'duration-1000 ease-out engaged:scale-[1.03]',
  // 수다쟁이: 들썩이며 튀어 오른다
  chatty: 'duration-300 ease-spring engaged:-translate-y-2 engaged:rotate-2 engaged:scale-110',
  // 장난꾸러기: 크게 기우뚱한다
  playful: 'duration-600 ease-spring engaged:rotate-6 engaged:scale-110',
  // 차분함: 천천히 다가온다
  calm: 'duration-1000 ease-out engaged:scale-105',
  // 논리적: 군더더기 없이 또렷하게 당겨진다
  logical: 'duration-200 ease-linear engaged:scale-110',
  // 자유로움: 비스듬히 흘러간다
  free: 'duration-1000 ease-out engaged:translate-x-2 engaged:-translate-y-2 engaged:rotate-3 engaged:scale-110',
  // 승부욕: 순식간에 훅 들이댄다
  competitive: 'duration-150 ease-out engaged:scale-125',
  // 위로: 살며시 내려앉는다
  comfort: 'duration-1000 ease-out engaged:translate-y-1 engaged:scale-105',
}

export function getCardReaction(characterId: string) {
  const personalityId = getCharacterTraits(characterId)?.tagIds[0]
  return {
    line: lines[characterId] ?? '안녕하세요.',
    motion: (personalityId && motions[personalityId]) || 'duration-600 ease-out engaged:scale-105',
  }
}
