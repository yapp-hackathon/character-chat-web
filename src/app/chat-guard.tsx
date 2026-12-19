import { Outlet, useMatch } from 'react-router'

import { TabBar } from '@/components/navigation/tab-bar'
import { LoginPrompt } from '@/features/my/components/login-prompt'
import { useIsLoggedIn } from '@/stores/auth'

/** 주소 변경을 프레임 안에서 구독해 홈 필터 변경이 양옆 로고와 캐릭터까지 다시 그리지 않게 한다. */
export function ChatGuard() {
  const chat = useMatch('/chat/*')
  const isLoggedIn = useIsLoggedIn()
  if (!chat || isLoggedIn) return <Outlet />

  return (
    <>
      <LoginPrompt forChat />
      <TabBar />
    </>
  )
}
