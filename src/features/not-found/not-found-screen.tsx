import { useNavigate } from 'react-router'

import { BrandMark, Button } from '@/components/ui'

// 왼쪽일수록 옅다. 로고가 오른쪽으로 스르륵 지나간 자국이다
const trail = ['opacity-6', 'opacity-14', 'opacity-30', ''] as const

/** 없는 주소로 들어왔을 때 보이는 화면. 제목 줄 · 탭 바 없이 프레임 전체를 쓴다. */
export function NotFoundScreen() {
  const navigate = useNavigate()

  return (
    <main className="flex h-full flex-col items-center justify-center px-7 pb-10 text-center">
      {/* -ml-10: 잔상이 아니라 또렷한 로고가 가운데 가까이 오게 묶음을 왼쪽으로 민다 */}
      <div className="-ml-10 flex *:not-last:-mr-11">
        {trail.map(opacity => (
          <BrandMark key={opacity} className={`size-18 ${opacity}`} />
        ))}
      </div>
      <p className="mt-5.5 text-sm font-bold tracking-wider text-accent-ink">404</p>
      <h1 className="mt-2 text-xl font-bold">페이지가 스르륵 사라졌어요</h1>
      <p className="mt-2 text-sm text-ink-muted">주소가 잘못됐거나, 지금은 없는 페이지예요.</p>
      {/* replace: 뒤로 가기를 눌렀을 때 이 화면으로 되돌아오지 않게 한다 */}
      <Button variant="accent" className="mt-7 px-5" onClick={() => navigate('/', { replace: true })}>
        홈으로 가기
      </Button>
    </main>
  )
}
