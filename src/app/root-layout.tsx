import { Outlet } from 'react-router'

import { WebviewFrame } from '@/components/layout/webview-frame'
import { Toaster } from '@/components/ui'

export function RootLayout() {
  return (
    <WebviewFrame>
      <Outlet />
      <Toaster />
    </WebviewFrame>
  )
}
