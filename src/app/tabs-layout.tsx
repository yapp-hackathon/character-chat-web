import { Outlet } from 'react-router'

import { TabBar } from '@/components/navigation/tab-bar'

export function TabsLayout() {
  return (
    <>
      <Outlet />
      <TabBar />
    </>
  )
}
