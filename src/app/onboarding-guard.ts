import { redirect } from 'react-router'

import { isOnboarded } from '@/features/onboarding/onboarding-storage'

/** 탭 화면의 loader. 온보딩을 마치지 않았으면 온보딩으로 보낸다. */
export function requireOnboarding() {
  return isOnboarded() ? null : redirect('/onboarding')
}
