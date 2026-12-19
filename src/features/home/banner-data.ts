import keyringUrl from '@/assets/banners/keyring.webp'
import { freeGiftPath } from '@/constants/routes'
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
    description: '크리스마스 선물로 무료 크레딧을 받아 가세요.',
    to: freeGiftPath,
    cta: '무료 크레딧 받기',
  },
  {
    id: 'hot-luna',
    kind: 'character',
    label: '지금 핫한 캐릭터',
    title: '오늘 밤 별자리 얘기, 끝까지 들어 줄래요?',
    description: '루나 · 밤하늘을 보는 천문학자',
    characterId: 'luna',
    cta: '대화하러 가기',
    theme: 'night',
  },
  {
    id: 'keyring',
    kind: 'goods',
    label: '키링 이벤트',
    title: '최애 캐릭터를 키링으로 받아 보세요',
    description: '가장 많이 대화한 캐릭터가 키링이 돼요.',
    imageUrl: keyringUrl,
    theme: 'holiday',
  },
  {
    id: 'soon-kai',
    kind: 'character',
    label: 'COMING SOON',
    title: '말은 없는데 내 주문은 다 외우고 있어요',
    description: '카이 · 곧 만나요',
    characterId: 'kai',
  },
]
