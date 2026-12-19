// 좌표는 전부 420×168(배너 위쪽 띠) 기준이다. 배너 폭에 맞춰 위쪽에 붙여 그린다. [x, y, 반지름, 불투명도]
const stars = [
  [14, 22, 0.7, 0.5], [46, 150, 0.6, 0.35], [72, 12, 0.9, 0.6], [118, 34, 0.6, 0.35], [150, 8, 0.7, 0.5],
  [176, 152, 0.7, 0.4], [198, 24, 1, 0.7], [216, 118, 0.6, 0.35], [232, 12, 0.6, 0.45], [298, 14, 0.8, 0.55],
  [312, 72, 0.6, 0.35], [330, 156, 0.7, 0.4], [352, 10, 0.6, 0.45], [388, 20, 0.9, 0.6], [406, 96, 0.7, 0.4],
] as const
// 숨 쉬듯 깜빡이는 별
const twinkles = [[96, 20, 1.1], [222, 58, 0.9], [322, 30, 1.2], [398, 150, 1]] as const

/**
 * 루나 배너의 바탕: 겨울 밤하늘. 잔별과 오리온자리(비스듬한 허리띠 세 별, 왼쪽 위의 주황빛 베텔게우스, 오른쪽 아래의 리겔),
 * 오른쪽 아래에는 옥상의 빨간 랜턴 불빛이 번진다. 카드(isolate) 안에서 글자 · 그림 뒤에 깔린다.
 */
export function BannerNightSky() {
  return (
    <>
      <span aria-hidden className="absolute -right-8 -bottom-16 -z-10 size-44 rounded-full bg-ember/25 blur-2xl" />
      <svg
        aria-hidden
        viewBox="0 0 420 168"
        preserveAspectRatio="xMidYMin meet"
        className="absolute inset-0 -z-10 size-full"
      >
        {stars.map(([x, y, r, opacity]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} opacity={opacity} className="fill-on-accent" />
        ))}
        <g className="animate-pulse motion-reduce:animate-none">
          {twinkles.map(([x, y, r]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={r} className="fill-on-accent" />
          ))}
        </g>
        <g transform="translate(80 6)">
          <path
            d="M251 34 289 40M251 34 262 90 255 134M289 40 278 82 293 128M262 90 278 82"
            fill="none"
            strokeWidth="0.6"
            className="stroke-on-accent/25"
          />
          <circle cx="251" cy="34" r="2.6" className="fill-ember" />
          <circle cx="289" cy="40" r="1.5" className="fill-on-accent" />
          <circle cx="262" cy="90" r="1.4" className="fill-on-accent" />
          <circle cx="270" cy="86" r="1.4" className="fill-on-accent" />
          <circle cx="278" cy="82" r="1.4" className="fill-on-accent" />
          <circle cx="255" cy="134" r="1.5" className="fill-on-accent" />
          <circle cx="293" cy="128" r="2.2" className="fill-on-accent" />
        </g>
      </svg>
    </>
  )
}
