import { CalendarDays } from 'lucide-react'

import { Avatar } from '@/components/ui'
import type { User } from '@/types/user'

export function ProfileSummary({ user }: { readonly user: User }) {
  return (
    <section className="pt-2 pb-6">
      <Avatar name={user.nickname} imageUrl={user.imageUrl} size="xl" />
      <p className="mt-5 text-2xl font-bold">{user.nickname}</p>
      <p className="mt-0.5 text-ink-muted">@{user.handle}</p>
      <p className="mt-3">{user.bio}</p>
      <p className="mt-3 flex items-center gap-1.5 text-ink-muted">
        <CalendarDays aria-hidden className="size-4" />
        {user.joinedAt} 가입
      </p>
    </section>
  )
}
