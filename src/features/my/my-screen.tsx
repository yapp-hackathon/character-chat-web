import { ChevronRight } from 'lucide-react'

import { Avatar, Screen } from '@/components/ui'
import { me } from '@/data/me'

import { myMenus } from './my-menu-data'

export function MyScreen() {
  return (
    <Screen title="내정보">
      <section className="flex items-center gap-4 py-4">
        <Avatar name={me.nickname} size="lg" />
        <div>
          <p className="text-lg font-bold">{me.nickname}</p>
          <p className="mt-1 text-sm text-ink-muted">{me.bio}</p>
        </div>
      </section>
      <ul className="divide-y divide-line border-t border-line">
        {myMenus.map(menu => (
          <li key={menu} className="flex items-center justify-between py-4">
            <span>{menu}</span>
            <ChevronRight aria-hidden className="size-4 text-ink-muted" />
          </li>
        ))}
      </ul>
    </Screen>
  )
}
