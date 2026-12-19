import { ChevronRight } from 'lucide-react'

import { Avatar, Screen } from '@/components/ui'
import { me } from '@/data/me'
import { setLoggedIn, useIsLoggedIn } from '@/stores/auth'

import { myMenus } from './my-menu-data'

export function MyScreen() {
  const isLoggedIn = useIsLoggedIn()

  return (
    <Screen title="내정보">
      {isLoggedIn && (
        <section className="flex items-center gap-4 py-4">
          <Avatar name={me.nickname} size="lg" />
          <div>
            <p className="text-lg font-bold">{me.nickname}</p>
            <p className="mt-1 text-sm text-ink-muted">{me.bio}</p>
          </div>
        </section>
      )}
      <ul className="divide-y divide-line border-t border-line">
        {myMenus.map(menu => (
          <li key={menu} className="flex items-center justify-between py-4">
            <span>{menu}</span>
            <ChevronRight aria-hidden className="size-4 text-ink-muted" />
          </li>
        ))}
      </ul>
      {/* 임시: 로그인 상태 전환용. 내정보 화면을 새로 만들 때 로그인 유도 화면 · 로그아웃 메뉴로 옮긴다 */}
      <button
        type="button"
        onClick={() => setLoggedIn(!isLoggedIn)}
        className="mt-6 h-11 w-full rounded-full border border-line font-semibold outline-none focus-visible:ring-2 focus-visible:ring-accent-ink active:opacity-80"
      >
        {isLoggedIn ? '로그아웃' : '로그인'}
      </button>
    </Screen>
  )
}
