import photoStripUrl from '@/assets/banners/photo-strip.webp'

/**
 * 네컷 배너의 그림: 둥근 창 안에 캐릭터와 함께 찍은 네컷 사진 두 줄이 비스듬히 지나간다. 창보다 조금 크게 걸쳐 위아래로 넘친 부분은 창이 잘라 낸다.
 * 사진 위에도, 사진과 아래 글자 사이에도 아무것도 덮지 않는다. 그림은 배너 한 장의 3배 크기(1260×1134)이고 바탕이 투명하다.
 */
export function BannerPhotoStrip() {
  return (
    <span aria-hidden className="relative size-full overflow-hidden rounded-2xl bg-surface/40">
      <img src={photoStripUrl} loading="lazy" fetchPriority="low" alt="" className="absolute -top-4 left-[46%] w-[110%] max-w-none -translate-x-1/2" />
    </span>
  )
}
