import { WebviewFrame } from '@/components/layout/webview-frame'
import { Toaster } from '@/components/ui'

import { ChatGuard } from './chat-guard'

export function RootLayout() {
  return (
    <WebviewFrame>
      <ChatGuard />
      <Toaster />
    </WebviewFrame>
  )
}
