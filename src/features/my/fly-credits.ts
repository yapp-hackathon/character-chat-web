// 곡선은 global.css 의 ease-out-strong 과 같은 값, drawer 는 처음에 빠르고 길게 잦아드는 곡선이다.
const out = 'cubic-bezier(0.23, 1, 0.32, 1)'
const drawer = 'cubic-bezier(0.32, 0.72, 0, 1)'

/** 양말이 터져 나와 잠깐 머무는 자리(출발점 기준 px). 위쪽으로 부채꼴이다. */
const scatter = [
  [-46, -30],
  [-22, -54],
  [2, -40],
  [26, -58],
  [48, -28],
] as const

const duration = 1300
const stagger = 90
/** 전체 시간 중 터져 나오는 구간의 끝, 날아가 닿는 시점. 그 뒤는 사라지는 구간이다. */
const burstEnd = 0.3
const landAt = 0.94

/**
 * CreditFlyers 의 양말들을 target 까지 날려 보낸다. 터져 나와 흩어졌다가, 하나씩 포물선을 그리며 빨려 들어간다.
 * 직선으로 가지 않게 가로(바깥 요소)와 세로(안쪽 요소)를 따로 움직인다: 세로가 먼저 치고 올라가고 가로가 뒤따라 휜다.
 * transform · opacity 만 쓴다. onLand 는 첫 양말이 닿을 때, onDone 은 마지막이 닿을 때 불린다.
 */
export function flyCredits(container: Element | null, target: Element | null, onLand: () => void, onDone: () => void) {
  const items = [...(container?.children ?? [])]
  if (!target || items.length === 0 || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    onLand()
    onDone()
    return
  }
  const to = target.getBoundingClientRect()

  items.forEach((outer, index) => {
    const inner = outer.firstElementChild
    if (!inner) return
    const from = outer.getBoundingClientRect()
    const dx = to.left + to.width / 2 - from.left - from.width / 2
    const dy = to.top + to.height / 2 - from.top - from.height / 2
    const [sx, sy] = scatter[index % scatter.length] ?? [0, 0]
    const timing = { duration, delay: index * stagger }

    outer.animate(
      [
        { transform: 'translateX(0)', easing: out },
        { transform: `translateX(${sx}px)`, offset: burstEnd, easing: 'ease-in-out' },
        { transform: `translateX(${dx}px)`, offset: landAt },
        { transform: `translateX(${dx}px)` },
      ],
      timing,
    )
    const flight = inner.animate(
      [
        { opacity: 0, transform: 'translateY(0) scale(0.4) rotate(0deg)', easing: out },
        { opacity: 1, transform: `translateY(${sy}px) scale(1) rotate(${sx / 3}deg)`, offset: burstEnd, easing: drawer },
        { opacity: 1, transform: `translateY(${dy}px) scale(0.6) rotate(0deg)`, offset: landAt },
        { opacity: 0, transform: `translateY(${dy}px) scale(0.4) rotate(0deg)` },
      ],
      timing,
    )
    flight.onfinish = () => {
      // 닿을 때마다 받는 쪽 아이콘이 톡 커졌다 돌아온다
      target.animate([{ scale: 1 }, { scale: 1.25 }, { scale: 1 }], { duration: 300, easing: out })
      if (index === 0) onLand()
      if (index === items.length - 1) onDone()
    }
  })
}
