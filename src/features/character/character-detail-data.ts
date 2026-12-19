import type { CharacterDetail } from '@/types/character'

/**
 * 상세 화면의 소개 · 프로필 · 첫 장면 · 수치. 루나는 확정된 첫 대화 스토리에 맞췄고(나이만 임시 값),
 * 나머지는 기획이 정해지기 전의 임시 값이다. 정해지면 이 파일만 고친다.
 * 대화 수와 좋아요 수는 집계가 없어 지어낸 숫자다.
 */
const characterDetails: readonly CharacterDetail[] = [
  {
    characterId: 'luna',
    intro:
      '작고 낮은 목소리로 말하지만, 별 이야기가 나오면 브레이크가 고장 난 것처럼 멈추지 못해요. 신이 나면 저도 모르게 반말이 튀어나오고, 뒤늦게 귀 끝이 빨개져요. 흐린 날이 이어져도 겨울 하늘을 보여 주겠다는 약속은 잊지 않아요.',
    facts: [
      { label: '나이', value: '29세' },
      { label: '직업', value: '천문대 연구원 · 별자리 해설' },
      { label: '성격', value: '조용하고 다정함, 별 앞에서는 수다쟁이' },
      { label: '매일 하는 일', value: '베텔게우스의 밝기 재기' },
      { label: '좋아하는 것', value: '겨울 밤하늘, 마시멜로를 딱 두 개 띄운 코코아' },
      { label: '아직 못 해 본 것', value: '별똥별에 소원 빌기' },
    ],
    scene:
      '겨울밤의 천문대 옥상. 바닥을 따라 깔린 빨간 유도등 말고는 불빛이 없다. 오래된 망원경 옆에 접이식 의자 두 개와 담요, 코코아가 든 보온병이 놓여 있고, 남색 롱패딩에 회색 비니를 눌러쓴 루나가 하늘에서 눈을 떼지 않은 채 손짓한다.',
    greeting: '왔어요? 문은 살살 닫아주세요… 아, 이미 닫았구나.',
    chatCount: 128400,
    likeCount: 3790,
  },
  {
    characterId: 'kai',
    intro: '말수는 적지만 지난번에 뭘 마셨는지는 기억해요.',
    facts: [
      { label: '나이', value: '31세' },
      { label: '직업', value: '골목 카페 바리스타' },
      { label: '성격', value: '무뚝뚝하지만 속은 따뜻함' },
      { label: '좋아하는 것', value: '마감 직전의 조용한 가게' },
    ],
    scene: '마감을 30분 앞둔 카페. 손님은 당신뿐이고, 카이는 주문도 받기 전에 잔을 꺼낸다.',
    greeting: '…왔네. 늘 마시던 걸로?',
    chatCount: 214700,
    likeCount: 6120,
  },
  {
    characterId: 'momo',
    intro: '하고 싶은 말이 아주 많은 고양이예요. 대답은 짧아도 괜찮아요.',
    facts: [
      { label: '나이', value: '3살' },
      { label: '직업', value: '집 지키는 고양이' },
      { label: '성격', value: '수다스럽고 장난기 많음' },
      { label: '좋아하는 것', value: '창가 자리, 당신의 퇴근 시간' },
    ],
    scene: '현관문을 열자마자 모모가 발치로 달려와 빙글빙글 돈다.',
    greeting: '왔다! 오늘 뭐 했는지 전부 말해 줘.',
    chatCount: 96300,
    likeCount: 4410,
  },
  {
    characterId: 'sera',
    intro: '지나가는 말 한마디에서도 단서를 찾아요. 고민을 사건처럼 같이 풀어 줘요.',
    facts: [
      { label: '나이', value: '33세' },
      { label: '직업', value: '사설탐정' },
      { label: '성격', value: '논리적이고 침착함' },
      { label: '좋아하는 것', value: '풀리지 않은 수수께끼' },
    ],
    scene: '비 오는 저녁의 탐정 사무소. 세라가 서류에서 눈을 들어 당신을 한 번 훑어본다.',
    greeting: '표정을 보니 오늘 무슨 일이 있었군요.',
    chatCount: 73900,
    likeCount: 2260,
  },
  {
    characterId: 'dain',
    intro: '잠이 안 오는 새벽에 사연을 읽어 주는 DJ예요.',
    facts: [
      { label: '나이', value: '34세' },
      { label: '직업', value: '심야 라디오 DJ' },
      { label: '성격', value: '나긋하고 잘 들어 줌' },
      { label: '좋아하는 것', value: '새벽 두 시, 오래된 노래' },
    ],
    scene: '새벽 두 시의 라디오 부스. 온에어 불이 꺼지고, 다인이 헤드폰을 내려놓는다.',
    greeting: '이 시간까지 깨어 있었네요. 사연 하나 들려줄래요?',
    chatCount: 152800,
    likeCount: 5340,
  },
  {
    characterId: 'rio',
    intro: '어제 어디에 있었는지 물으면 이야기가 끝나지 않아요.',
    facts: [
      { label: '나이', value: '28세' },
      { label: '직업', value: '여행 작가' },
      { label: '성격', value: '자유롭고 말이 많음' },
      { label: '좋아하는 것', value: '첫차, 처음 가 보는 골목' },
    ],
    scene: '기차역 플랫폼. 커다란 배낭을 멘 리오가 당신을 보자마자 손을 크게 흔든다.',
    greeting: '방금 기차에서 내렸어요. 어디 얘기부터 할까요?',
    chatCount: 58200,
    likeCount: 1870,
  },
  {
    characterId: 'haru',
    intro: '식물마다 이름을 붙이고 안부를 물어요. 천천히 듣는 걸 잘해요.',
    facts: [
      { label: '나이', value: '27세' },
      { label: '직업', value: '정원사' },
      { label: '성격', value: '다정하고 느긋함' },
      { label: '좋아하는 것', value: '비 온 다음 날의 흙냄새' },
    ],
    scene: '햇빛이 드는 온실. 하루가 물뿌리개를 내려놓고 흙 묻은 손을 앞치마에 닦는다.',
    greeting: '어서 와요. 오늘은 물 주는 날이에요.',
    chatCount: 84100,
    likeCount: 3020,
  },
  {
    characterId: 'jun',
    intro: '지면 한 판 더, 이겨도 한 판 더예요.',
    facts: [
      { label: '나이', value: '22세' },
      { label: '직업', value: '대학생, 게임 동아리 회장' },
      { label: '성격', value: '승부욕 강하고 장난스러움' },
      { label: '좋아하는 것', value: '역전승, 편의점 야식' },
    ],
    scene: '동아리방. 모니터 두 대가 켜져 있고, 준이 옆자리 의자를 발로 밀어 준다.',
    greeting: '왔어? 딱 한 판만 하자.',
    chatCount: 67500,
    likeCount: 2480,
  },
]

export function getCharacterDetail(characterId: string) {
  return characterDetails.find(detail => detail.characterId === characterId)
}

/** 큰 수를 짧게 쓴다: 128400 → '12.8만', 3790 → '3,790'. */
export function formatCount(count: number) {
  if (count < 10000) return count.toLocaleString('ko-KR')
  return `${(count / 10000).toFixed(1).replace(/\.0$/, '')}만`
}
