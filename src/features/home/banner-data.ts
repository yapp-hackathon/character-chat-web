import type { Banner } from '@/types/banner'

/**
 * 홈 배너. 배열 순서대로 넘어간다.
 * 이벤트 내용 · 문구는 기획이 정해지기 전의 임시 값이다. 정해지면 이 배열만 고친다.
 */
export const homeBanners: readonly Banner[] = [
  {
    id: 'solo-christmas',
    kind: 'event',
    imageUrl: '/banners/christmas.webp',
    label: '크리스마스 선물',
    title: '첫 대화는\n산타가 쏠게요!',
    description: '12.25까지 매일 1회 무료',
  },
  {
    id: 'hot-kai',
    kind: 'character',
    imageUrl: '/banners/kai-cafe.webp',
    label: '오늘의 캐릭터',
    title: '“마감했는데…\n넌 들어와.”',
    description: '골목 카페 바리스타',
    characterId: 'kai',
  },
  {
    id: 'keyring',
    kind: 'goods',
    imageUrl: '/banners/momo-keyring.webp',
    label: '한정 굿즈 이벤트',
    title: '모모랑 매일\n붙어 다닐래?',
    description: '모모 키링 100명 추첨',
  },
  {
    id: 'hot-luna',
    kind: 'character',
    imageUrl: '/banners/winter-sky.webp',
    label: '오늘의 캐릭터',
    title: '“저기, 별똥별!\n소원 빌어요.”',
    description: '천문대 연구원',
    characterId: 'luna',
  },
]
