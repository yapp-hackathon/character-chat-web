import { Outlet } from 'react-router'

import { WebviewFrame } from '@/components/layout/webview-frame'

export function RootLayout() {
  return (
    <WebviewFrame>
      <Outlet />
    </WebviewFrame>
  )
}
