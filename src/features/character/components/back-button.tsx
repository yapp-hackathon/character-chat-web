import { ArrowLeft } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router'

/** 헤더 왼쪽에 놓는 뒤로 가기. 앞 화면으로 돌아가고, 주소로 바로 들어와 돌아갈 곳이 없으면 홈으로 간다. */
export function BackButton() {
  const navigate = useNavigate()
  const location = useLocation()

  function goBack() {
    // 앱 안에서 이동해 온 적이 없는 첫 화면은 key 가 'default' 다.
    if (location.key === 'default') {
      navigate('/', { replace: true })
      return
    }
    navigate(-1)
  }

  return (
    <button
      type="button"
      aria-label="뒤로"
      onClick={goBack}
      className="-ml-2 rounded-full p-2 outline-none focus-visible:ring-2 focus-visible:ring-accent-ink"
    >
      <ArrowLeft aria-hidden className="size-5" />
    </button>
  )
}
