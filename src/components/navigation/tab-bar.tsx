import { House, MessageCircle, UserRound, type LucideIcon } from 'lucide-react'
import { useLocation } from 'react-router'

import { GlassLens } from '@/components/liquid-glass/glass-lens'
import { Avatar } from '@/components/ui'
import { getActiveTab, tabRoutes, type TabName } from '@/constants/tab-routes'
import { me } from '@/data/me'
import { useIsLoggedIn } from '@/stores/auth'

import { TabButton } from './tab-button'

const tabIcons: Record<TabName, LucideIcon> = {
  home: House,
  chat: MessageCircle,
  my: UserRound,
}

/**
 * 플로팅 리퀴드 글래스 GNB. 아이콘만 보이고, 선택된 탭은 어두운 알약 + 채운 아이콘으로 표시한다.
 * 바 자체의 프로스트는 CSS backdrop-filter, 선택 표시가 이동할 때의 굴절 렌즈는 GlassLens(WebGL2)가 그린다.
 * GlassLens 계약: 컨테이너는 `relative isolate`(border 금지 — 렌즈 좌표가 1px 어긋난다), 렌즈가 첫 자식,
 * 옵션은 `role="tab"`, 선택된 옵션 안에 `data-glass-highlight`.
 */
export function TabBar() {
  const active = getActiveTab(useLocation().pathname)
  const isLoggedIn = useIsLoggedIn()

  return (
    <nav
      aria-label="주요 메뉴"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center px-6 pb-[calc(env(safe-area-inset-bottom)+12px)]"
    >
      <div
        role="tablist"
        className="pointer-events-auto relative isolate flex w-full max-w-80 gap-1 rounded-full bg-ink/15 p-1.5 shadow-lg ring-1 shadow-canvas/60 ring-ink/10 backdrop-blur-xl backdrop-saturate-150"
      >
        <GlassLens value={active} />
        {tabRoutes.map(tab => {
          const selected = tab.name === active
          const Icon = tabIcons[tab.name]
          return (
            <TabButton key={tab.name} href={tab.href} label={tab.label} selected={selected}>
              {tab.name === 'my' && isLoggedIn ? (
                <Avatar name={me.nickname} size="sm" />
              ) : (
                // key: 렌즈가 svg 를 요소 단위로 캐시하므로, 채움이 바뀌면 새 요소로 갈아 줘야 옛 그림이 남지 않는다
                <Icon key={String(selected)} aria-hidden fill={selected ? 'currentColor' : 'none'} />
              )}
            </TabButton>
          )
        })}
      </div>
    </nav>
  )
}
