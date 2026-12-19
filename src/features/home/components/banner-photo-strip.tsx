import photoStripUrl from '@/assets/banners/photo-strip.webp'

const strip = 'absolute w-20 max-w-none rounded-md drop-shadow-lg'

/**
 * 네컷 배너의 그림: 둥근 창 안에 인화된 네컷 사진 두 줄이 위아래로 넘치게 비스듬히 놓여 있다(넘친 부분은 창이 잘라 낸다).
 * 같은 사진 한 장을 높이만 달리 걸쳐, 왼쪽 줄은 아래 컷들이, 오른쪽 줄은 위 컷들이 보인다.
 */
export function BannerPhotoStrip() {
  return (
    <span aria-hidden className="relative size-full overflow-hidden rounded-2xl bg-surface/40">
      <img src={photoStripUrl} alt="" className={`${strip} right-1/2 -bottom-10 mr-3 -rotate-6`} />
      <img src={photoStripUrl} alt="" className={`${strip} -top-8 left-1/2 ml-3 rotate-6`} />
    </span>
  )
}
