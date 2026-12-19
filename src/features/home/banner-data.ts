import type { Banner } from '@/types/banner'

/**
 * 홈 배너. 배열 순서대로 넘어간다.
 * 이벤트 내용 · 문구는 기획이 정해지기 전의 임시 값이다. 정해지면 이 배열만 고친다.
 */
export const homeBanners: readonly Banner[] = [
  {
    id: 'solo-christmas',
    kind: 'event',
    label: '크리스마스 이벤트',
    title: '솔로 크리스마스, 혼자 보내지 마세요',
    description: '12월 25일까지 매일 첫 대화가 무료예요.',
  },
  {
    id: 'hot-kai',
    kind: 'character',
    label: '지금 핫한 캐릭터',
    title: '말은 없는데 내 주문은 다 외우고 있어요',
    description: '카이 · 무뚝뚝한 바리스타',
    characterId: 'kai',
  },
  {
    id: 'keyring',
    kind: 'goods',
    label: '키링 이벤트',
    title: '최애 캐릭터를 키링으로 받아 보세요',
    description: '가장 많이 대화한 캐릭터가 키링이 돼요.',
  },
  {
    id: 'hot-luna',
    kind: 'character',
    label: '지금 핫한 캐릭터',
    title: '오늘 밤 별자리 얘기, 끝까지 들어 줄래요?',
    description: '루나 · 밤하늘을 보는 천문학자',
    characterId: 'luna',
  },
]
