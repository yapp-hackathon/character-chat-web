import { CalendarDays } from 'lucide-react'

import { Avatar, Button } from '@/components/ui'
import { toast } from '@/stores/toast'
import type { User } from '@/types/user'

export function ProfileSummary({ user }: { readonly user: User }) {
  const stats = [
    { label: '대화 중', value: user.chatCharacterCount.toLocaleString('ko-KR') },
    { label: '메시지', value: user.messageCount.toLocaleString('ko-KR') },
    { label: '함께', value: `${user.daysTogether}일` },
  ]

  return (
    <section className="pt-2 pb-6">
      <div className="flex items-end justify-between">
        <Avatar name={user.nickname} imageUrl={user.imageUrl} size="xl" />
        {/* shortcut: 편집 화면이 없어 알림만 띄운다, 화면이 생기면 Link 로 바꾼다 */}
        <Button onClick={() => toast.show('프로필 편집은 아직 준비 중이에요.')}>프로필 편집</Button>
      </div>
      <p className="mt-5 text-2xl font-bold">{user.nickname}</p>
      <p className="mt-0.5 text-ink-muted">@{user.handle}</p>
      <p className="mt-3">{user.bio}</p>
      <p className="mt-3 flex items-center gap-1.5 text-ink-muted">
        <CalendarDays aria-hidden className="size-4" />
        {user.joinedAt} 가입
      </p>
      <dl className="mt-3 flex gap-5">
        {stats.map(stat => (
          <div key={stat.label} className="flex flex-row-reverse gap-1.5">
            <dt className="text-ink-muted">{stat.label}</dt>
            <dd className="font-semibold">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
