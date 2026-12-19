import type { ChatScenario } from '@/types/chat'

import { lunaChatScenario } from './luna-chat-data'

const scenarios: readonly ChatScenario[] = [
  lunaChatScenario,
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
        { role: 'character', content: '골목 끝에 작은 정원이 생겼대. 우리만 아는 비밀 장소로 삼으면 어때?', expression: 'smile' },
      ],
      [
        { role: 'narration', content: '모모가 먼저 달려가다 당신을 기다리며 돌아본다.' },
        { role: 'character', content: '좋아, 같이 가자! 오늘은 어떤 재미있는 일이 기다리고 있을까?', expression: 'beaming' },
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
        { role: 'character', content: '급하게 말하지 않아도 돼요. 커피 마시면서 천천히 얘기해요.', expression: 'smile' },
      ],
      [
        { role: 'narration', content: '커피 머신 소리가 잦아들고, 카이가 맞은편 의자에 앉는다.' },
        { role: 'character', content: '듣고 있어요. 오늘은 가게도 한가하니까, 조금 더 있다 가도 괜찮아요.', expression: 'beaming' },
      ],
    ],
  },
]

export function getChatScenario(roomId: string) {
  return scenarios.find(scenario => scenario.roomId === roomId)
}
