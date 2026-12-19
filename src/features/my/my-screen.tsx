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
          <p className="mt-1 text-sm text-neutral-500">{me.bio}</p>
        </div>
      </section>
      <ul className="divide-y divide-neutral-100 border-t border-neutral-100">
        {myMenus.map(menu => (
          <li key={menu} className="flex items-center justify-between py-4">
            <span>{menu}</span>
            <ChevronRight aria-hidden className="size-4 text-neutral-400" />
          </li>
        ))}
      </ul>
    </Screen>
  )
}
