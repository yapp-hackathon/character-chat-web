import { useEffect, useRef, useState } from 'react'

import type { Banner } from '@/types/banner'

import { BannerSlide } from './banner-slide'

/** 손대지 않으면 이 시간(ms)마다 다음 장으로 넘어간다. */
const autoSlideMs = 4000

/**
 * 홈의 소식 배너(이벤트 · 핫한 캐릭터 · 굿즈 …). 손으로 넘기면 한 장씩 멈추고(scroll-snap), 가만히 두면 autoSlideMs 마다 다음 장으로 간다.
 * 마지막 장 다음은 첫 장이다. 넘길 때마다 타이머를 다시 세고, "동작 줄이기"가 켜져 있으면 저절로 넘기지 않는다.
 */
export function HomeBanner({ banners }: { readonly banners: readonly Banner[] }) {
  const trackRef = useRef<HTMLUListElement>(null)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (banners.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setTimeout(() => {
      const track = trackRef.current
      track?.scrollTo({ left: ((index + 1) % banners.length) * track.clientWidth, behavior: 'smooth' })
    }, autoSlideMs)
    return () => window.clearTimeout(timer)
  }, [index, banners.length])

  if (banners.length === 0) return null

  return (
    <section
      aria-roledescription="carousel"
      aria-label="소식"
      className="pb-4 transition-opacity duration-300 motion-reduce:transition-none starting:opacity-0"
    >
      <ul
        ref={trackRef}
        onScroll={event => setIndex(Math.round(event.currentTarget.scrollLeft / event.currentTarget.clientWidth))}
        className="-mx-5 flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none]"
      >
        {banners.map(banner => (
          <BannerSlide key={banner.id} banner={banner} />
        ))}
      </ul>
      <div aria-hidden className="mt-3 flex justify-center gap-1.5">
        {banners.map((banner, bannerIndex) => (
          <span
            key={banner.id}
            className={`h-1.5 rounded-full transition-all duration-600 ease-spring motion-reduce:transition-none ${
              bannerIndex === index ? 'w-4 bg-accent-ink' : 'w-1.5 bg-line'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
