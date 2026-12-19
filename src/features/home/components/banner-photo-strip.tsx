import photoStripUrl from '@/assets/banners/photo-strip.webp'

const strip = 'absolute w-15 max-w-none rounded-md drop-shadow-lg'

/**
 * 네컷 배너의 그림: 인화된 네컷 사진 두 줄이 카드 위아래로 넘치게 비스듬히 놓여 있다(넘친 부분은 카드가 잘라 낸다).
 * 같은 사진 한 장을 높이만 달리 걸쳐, 왼쪽 줄은 아래 컷들이, 오른쪽 줄은 위 컷들이 보인다.
 */
export function BannerPhotoStrip() {
  return (
    <span aria-hidden className="relative h-full w-34 shrink-0">
      <img src={photoStripUrl} alt="" className={`${strip} -bottom-12 left-0 -rotate-6`} />
      <img src={photoStripUrl} alt="" className={`${strip} -top-9 right-0 rotate-6`} />
    </span>
  )
}
