import type { ReactNode } from 'react'
import { createBrowserRouter } from 'react-router'

import { archivePath, chargePath } from '@/constants/routes'
import { tabRoutes, type TabName } from '@/constants/tab-routes'
import { CharacterDetailScreen } from '@/features/character/character-detail-screen'
import { ArchivedPhotoScreen } from '@/features/archive/archived-photo-screen'
import { ChatListScreen } from '@/features/chat/chat-list-screen'
import { ChatRoomScreen } from '@/features/chat/chat-room-screen'
import { HomeScreen } from '@/features/home/home-screen'
import { ArchiveScreen } from '@/features/my/archive-screen'
import { ChargeScreen } from '@/features/my/charge-screen'
import { MyScreen } from '@/features/my/my-screen'
import { NotFoundScreen } from '@/features/not-found/not-found-screen'
import { OnboardingScreen } from '@/features/onboarding/onboarding-screen'
import { PhotoBoothScreen } from '@/features/photo-booth/photo-booth-screen'
import { WebtoonScreen } from '@/features/webtoon/webtoon-screen'

/* 첫 방문은 스플래시에서 바로 홈으로 진입한다. 온보딩을 다시 켤 때 아래 loader도 복구한다.
import { requireOnboarding } from './onboarding-guard'
*/
import { RootLayout } from './root-layout'
import { TabsLayout } from './tabs-layout'

const tabScreens: Record<TabName, ReactNode> = {
  home: <HomeScreen />,
  chat: <ChatListScreen />,
  my: <MyScreen />,
}

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        element: <TabsLayout />,
        /*
        loader: requireOnboarding,
        */
        children: tabRoutes.map(tab => ({ path: tab.href, element: tabScreens[tab.name] })),
      },
      { path: '/character/:characterId', element: <CharacterDetailScreen /> },
      // 탭 바가 없는 화면(채팅방 등)은 TabsLayout 밖, 이 자리에 추가한다.
      { path: '/chat/:roomId', element: <ChatRoomScreen /> },
      { path: '/chat/:roomId/archive', element: <ArchiveScreen /> },
      { path: '/chat/:roomId/archive/photos/:photoId', element: <ArchivedPhotoScreen /> },
      { path: '/chat/:roomId/photo-booth', element: <PhotoBoothScreen /> },
      { path: '/webtoon/:webtoonId', element: <WebtoonScreen /> },
      { path: '/onboarding', element: <OnboardingScreen /> },
      { path: chargePath, element: <ChargeScreen /> },
      { path: archivePath, element: <ArchiveScreen /> },
      { path: '*', element: <NotFoundScreen /> },
    ],
  },
])
