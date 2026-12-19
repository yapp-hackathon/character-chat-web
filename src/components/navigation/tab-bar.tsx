import { House, MessageCircle, UserRound, type LucideIcon } from 'lucide-react'
import { useState, type PointerEvent } from 'react'
import { useLocation } from 'react-router'

import { GlassLens } from '@/components/liquid-glass/glass-lens'
import { Avatar } from '@/components/ui'
import { getActiveTab, tabRoutes, type TabName } from '@/constants/tab-routes'
import { me } from '@/data/me'
import { useIsLoggedIn } from '@/stores/auth'
import { useHasUnreadChat } from '@/stores/chat-inbox'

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
  const hasUnread = useHasUnreadChat()
  // 누른 채 끌어 렌즈가 올라가 있는 탭. 렌즈는 손을 떼기 전까지 선택을 바꾸지 않으므로 음영만 먼저 따라간다.
  const [held, setHeld] = useState<TabName | null>(null)
  // shortcut: 탭 폭이 같아서 x 를 등분해 찾는다(렌즈의 최근접 계산과 1~2px 차이), 탭 폭이 달라지면 각 탭의 rect 로 바꾼다.
  const track = (e: PointerEvent<HTMLDivElement>) => {
    const { left, width } = e.currentTarget.getBoundingClientRect()
    const i = Math.floor(((e.clientX - left) / width) * tabRoutes.length)
    setHeld(e.buttons & 1 ? (tabRoutes[Math.max(0, Math.min(i, tabRoutes.length - 1))]?.name ?? null) : null)
  }
  const release = () => setHeld(null)

  return (
    <nav
      aria-label="주요 메뉴"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center px-8 pb-[calc(env(safe-area-inset-bottom)+12px)]"
    >
      <div
        role="tablist"
        onPointerDown={track}
        onPointerMove={track}
        onPointerUp={release}
        onPointerCancel={release}
        onPointerLeave={release}
        className="pointer-events-auto relative isolate flex w-full max-w-74 gap-1 rounded-full bg-ink/15 p-1.5 shadow-lg ring-1 shadow-canvas/60 ring-ink/10 backdrop-blur-xl backdrop-saturate-150"
      >
        <GlassLens value={active} />
        {tabRoutes.map(tab => {
          const selected = tab.name === active
          const lit = held ? tab.name === held : selected
          const Icon = tabIcons[tab.name]
          const unread = tab.name === 'chat' && isLoggedIn && hasUnread
          return (
            <TabButton key={tab.name} href={tab.href} label={unread ? '채팅, 읽지 않은 메시지 있음' : tab.label} selected={selected} lit={lit}>
              {tab.name === 'my' && isLoggedIn ? (
                <Avatar name={me.nickname} imageUrl={me.imageUrl} size="sm" />
              ) : (
                // 채움은 fill 속성이 아니라 클래스로 준다: 렌즈는 svg 를 class 없이 복제해 캐시하므로 렌즈 안 그림은 늘 외곽선이라
                // 옛 채움이 남지 않고, 요소를 갈아 끼우지 않으니 음영이 옮겨 갈 때 채움도 같이 차오르고 빠진다.
                <Icon
                  aria-hidden
                  className={`fill-current transition-[fill-opacity] duration-200 ease-out motion-reduce:transition-none ${lit ? '' : '[fill-opacity:0]'}`}
                />
              )}
              {unread && <span aria-hidden className="absolute -top-0.5 -right-0.5 size-2.5 rounded-full bg-accent ring-2 ring-surface" />}
            </TabButton>
          )
        })}
      </div>
    </nav>
  )
}
