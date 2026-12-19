// 좌표는 전부 420×168(배너 위쪽 띠) 기준이다. 배너 폭에 맞춰 위쪽에 붙여 그린다.
// 위쪽에 늘어진 전구 줄의 전구: [x, 색]. 줄이 가장 처진 곳(y 11)에 하나씩 달린다.
const bulbs = [
  [35, 'fill-ember'], [105, 'fill-on-accent'], [175, 'fill-accent-ink'],
  [245, 'fill-ember'], [315, 'fill-on-accent'], [385, 'fill-accent-ink'],
] as const
// 눈송이: [x, y, 반지름, 불투명도]
const snow = [
  [18, 60, 1, 0.35], [52, 152, 1.2, 0.3], [140, 44, 0.9, 0.3], [196, 150, 1.1, 0.35], [228, 30, 1, 0.4],
  [262, 112, 1.3, 0.45], [284, 58, 0.9, 0.4], [300, 150, 1.1, 0.4], [408, 70, 1, 0.4], [400, 140, 1.2, 0.35],
] as const
// 반짝임(네 갈래 별): [x, y, 크기 배율]
const sparkles = [[250, 78, 1], [276, 134, 0.7], [236, 142, 0.6]] as const

/**
 * 키링 배너의 바탕: 크리스마스. 위쪽에 늘어진 전구 줄, 흩날리는 눈, 키링 뒤의 은은한 빛, 그 옆의 반짝임.
 * 카드(isolate) 안에서 글자 · 그림 뒤에 깔린다.
 */
export function BannerHoliday() {
  return (
    <>
      <span aria-hidden className="absolute top-2/5 left-1/2 -z-10 size-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-on-accent/10 blur-2xl" />
      <svg
        aria-hidden
        viewBox="0 0 420 168"
        preserveAspectRatio="xMidYMin meet"
        className="absolute inset-0 -z-10 size-full"
      >
        <path
          d="M0 2Q35 20 70 2Q105 20 140 2Q175 20 210 2Q245 20 280 2Q315 20 350 2Q385 20 420 2"
          fill="none"
          strokeWidth="0.8"
          className="stroke-on-accent/30"
        />
        {bulbs.map(([x, color]) => (
          <circle key={x} cx={x} cy="12.5" r="3" className={color} />
        ))}
        {snow.map(([x, y, r, opacity]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} opacity={opacity} className="fill-on-accent" />
        ))}
        <g className="animate-pulse motion-reduce:animate-none">
          {sparkles.map(([x, y, scale]) => (
            <path
              key={`${x}-${y}`}
              transform={`translate(${x} ${y}) scale(${scale})`}
              d="M0-7Q0 0 7 0 0 0 0 7 0 0-7 0 0 0 0-7Z"
              className="fill-ember"
            />
          ))}
        </g>
      </svg>
    </>
  )
}
