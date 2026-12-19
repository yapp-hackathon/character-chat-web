import type { ChatScenario } from '@/types/chat'

const scenarios: readonly ChatScenario[] = [
  {
    // 확정된 루나 첫 대화 스토리(겨울밤의 천문대 옥상)를 따른다. 첫 대사는 data/chat-rooms 의 lastMessage 다.
    roomId: 'room-1',
    worldTitle: '별을 잇는 천문대',
    worldDescription: '겨울밤의 천문대 옥상. 바닥을 따라 깔린 빨간 유도등 말고는 불빛이 없고, 오래된 망원경 옆에 접이식 의자 두 개가 놓여 있다.',
    playerRole: '2주 내내 흐리던 하늘이 갠 밤, 겨울 하늘을 보여 주겠다는 루나의 약속을 받으러 온 사람',
    opening: '철문을 밀자 차가운 공기가 얼굴을 덮친다. 남색 롱패딩에 회색 비니를 눌러쓴 루나가 하늘에서 눈을 떼지 않은 채, 털장갑 낀 손으로 이리 오라고 손짓한다.',
    replies: [
      [
        { role: 'narration', content: '루나가 담요를 툭 털어 어깨에 둘러 주고, 코코아에 마시멜로를 딱 두 개 띄워 건넨다.' },
        { role: 'character', content: '진짜 왔네요. 2주 동안 맨날 흐려서, 이번 겨울엔 약속 못 지키는 줄 알았어요. 휴대폰 화면은 켜지 마요. 눈이 어둠에 익는 데 이십 분 걸리거든요. …이제 위 봐요.', expression: 'happy' },
      ],
      [
        { role: 'narration', content: '장갑 낀 손가락이 허공에 천천히 선을 긋는다. 목소리에 조금씩 속도가 붙는다.' },
        { role: 'character', content: '별 세 개가 나란히 선 게 오리온 허리띠예요. 왼쪽 위 주황빛 별이 베텔게우스, 제가 매일 밤 밝기를 재는 별이고요. 저 빛은 몇백 년을 날아와서 하필 오늘 밤 여기 도착한 거예요. 그게 진짜, 진짜 좋지 않아? 그러니까 내 말은… 아. 죄송해요. 저 또 혼자 떠들었죠.', expression: 'surprised' },
      ],
      [
        { role: 'narration', content: '하늘 한쪽에서 가느다란 빛줄기 하나가 소리 없이 그어졌다가 사라진다.' },
        { role: 'character', content: '방금 봤어요? 소원 빌었어요? 전 한 번도 못 빌어 봤어요. 이번엔 제가 조용히 할게요. 저 하늘에서 뭐가 제일 먼저 보여요? 말해 주면 그 별 이야기 해 줄게요.', expression: 'calm' },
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
