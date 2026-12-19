import type { CharacterDetail } from '@/types/character'

/** 상세 화면의 소개 · 첫 인사 · 태그. 기획이 정해지기 전의 임시 값이다. 정해지면 이 파일만 고친다. */
const characterDetails: readonly CharacterDetail[] = [
  {
    characterId: 'luna',
    intro: '별자리 이야기를 시작하면 멈추지 못해요. 오늘 밤 하늘에 뭐가 보이는지 물어보세요.',
    greeting: '왔어요? 오늘은 겨울 별자리가 잘 보이는 밤이에요.',
    tags: ['차분함', '밤', '별'],
  },
  {
    characterId: 'kai',
    intro: '말수는 적지만 지난번에 뭘 마셨는지는 기억해요.',
    greeting: '…왔네. 늘 마시던 걸로?',
    tags: ['무뚝뚝', '다정함', '카페'],
  },
  {
    characterId: 'momo',
    intro: '하고 싶은 말이 아주 많은 고양이예요. 대답은 짧아도 괜찮아요.',
    greeting: '왔다! 오늘 뭐 했는지 전부 말해 줘.',
    tags: ['수다', '장난', '고양이'],
  },
  {
    characterId: 'sera',
    intro: '지나가는 말 한마디에서도 단서를 찾아요. 고민을 사건처럼 같이 풀어 줘요.',
    greeting: '표정을 보니 오늘 무슨 일이 있었군요.',
    tags: ['관찰력', '논리', '추리'],
  },
  {
    characterId: 'dain',
    intro: '잠이 안 오는 새벽에 사연을 읽어 주는 DJ예요.',
    greeting: '이 시간까지 깨어 있었네요. 사연 하나 들려줄래요?',
    tags: ['새벽', '위로', '음악'],
  },
  {
    characterId: 'rio',
    intro: '어제 어디에 있었는지 물으면 이야기가 끝나지 않아요.',
    greeting: '방금 기차에서 내렸어요. 어디 얘기부터 할까요?',
    tags: ['여행', '이야기꾼', '자유'],
  },
  {
    characterId: 'haru',
    intro: '식물마다 이름을 붙이고 안부를 물어요. 천천히 듣는 걸 잘해요.',
    greeting: '어서 와요. 오늘은 물 주는 날이에요.',
    tags: ['느긋함', '다정함', '식물'],
  },
  {
    characterId: 'jun',
    intro: '지면 한 판 더, 이겨도 한 판 더예요.',
    greeting: '왔어? 딱 한 판만 하자.',
    tags: ['승부욕', '장난', '게임'],
  },
]

export function getCharacterDetail(characterId: string) {
  return characterDetails.find(detail => detail.characterId === characterId)
}
