import type { ChatScenario } from '@/types/chat'

const scenarios: readonly ChatScenario[] = [
  {
    roomId: 'room-1',
    worldTitle: '별을 잇는 천문대',
    worldDescription: '도시의 불빛이 닿지 않는 언덕 위 천문대. 밤마다 별을 관측하며 서로의 이야기를 나누는 곳이다.',
    playerRole: '루나의 초대로 천문대를 처음 찾아온 방문객',
    opening: '천문대의 문을 열자 차가운 밤공기가 스며든다. 루나가 망원경 옆에서 당신을 돌아본다.',
    replies: [
      [
        { role: 'narration', content: '루나가 망원경의 높이를 당신에게 맞춘다.' },
        { role: 'character', content: '와 줬군요. 이쪽으로 와 봐요. 당신에게 꼭 보여 주고 싶은 별이 있어요.', expression: 'surprised' },
      ],
      [
        { role: 'narration', content: '관측실의 조명이 꺼지고, 둥근 창 너머로 별들이 드러난다.' },
        { role: 'character', content: '저기 유난히 밝은 빛이 보이나요? 오늘은 우리 둘만의 관측 기록을 남겨 볼까요?', expression: 'calm' },
      ],
      [
        { role: 'narration', content: '루나가 관측 일지의 빈 페이지를 펼치며 미소 짓는다.' },
        { role: 'character', content: '좋아요. 오늘 밤은 오래 기억에 남을 것 같아요. 조금만 더 함께 별을 봐요.', expression: 'happy' },
      ],
    ],
  },
  {
    roomId: 'room-2',
    worldTitle: '골목 끝 비밀 정원',
    worldDescription: '고양이와 사람이 함께 사는 작은 마을. 익숙한 골목 너머에 아직 발견하지 못한 장소가 기다린다.',
    playerRole: '모모와 함께 마을을 탐험하는 친구',
    opening: '창가에 따뜻한 햇살이 내려앉는다. 모모가 당신을 발견하고 반갑게 손을 흔든다.',
    replies: [
      [
        { role: 'narration', content: '모모의 귀가 쫑긋 선다.' },
        { role: 'character', content: '드디어 왔구나! 네가 오면 같이 가 보고 싶은 곳이 있었어.', expression: 'surprised' },
      ],
      [
        { role: 'narration', content: '낡은 담장 너머로 작은 정원의 문이 열린다.' },
        { role: 'character', content: '골목 끝에 작은 정원이 생겼대. 우리만 아는 비밀 장소로 삼으면 어때?', expression: 'calm' },
      ],
      [
        { role: 'narration', content: '모모가 먼저 달려가다 당신을 기다리며 돌아본다.' },
        { role: 'character', content: '좋아, 같이 가자! 오늘은 어떤 재미있는 일이 기다리고 있을까?', expression: 'happy' },
      ],
    ],
  },
  {
    roomId: 'room-3',
    worldTitle: '늦은 밤의 카페',
    worldDescription: '하루가 끝난 뒤에도 불이 꺼지지 않는 동네 카페. 한 잔의 커피를 사이에 두고 이야기가 시작된다.',
    playerRole: '카이가 늘 마시는 커피를 기억하는 단골',
    opening: '조용한 카페에 커피 향이 퍼진다. 카이가 익숙한 잔을 꺼내 카운터에 내려놓는다.',
    replies: [
      [
        { role: 'narration', content: '카이가 따뜻한 잔을 당신 앞으로 밀어 준다.' },
        { role: 'character', content: '왔네요. 오늘은 좀 늦었어요. 무슨 일 있었어요?', expression: 'surprised' },
      ],
      [
        { role: 'narration', content: '카이가 문에 걸린 팻말을 뒤집는다. 이제 카페에는 둘만 남았다.' },
        { role: 'character', content: '급하게 말하지 않아도 돼요. 커피 마시면서 천천히 얘기해요.', expression: 'calm' },
      ],
      [
        { role: 'narration', content: '커피 머신 소리가 잦아들고, 카이가 맞은편 의자에 앉는다.' },
        { role: 'character', content: '듣고 있어요. 오늘은 가게도 한가하니까, 조금 더 있다 가도 괜찮아요.', expression: 'happy' },
      ],
    ],
  },
]

export function getChatScenario(roomId: string) {
  return scenarios.find(scenario => scenario.roomId === roomId)
}
