import { UserRound } from 'lucide-react'

import { Button } from '@/components/ui'
import { setLoggedIn } from '@/stores/auth'

export function LoginPrompt() {
  return (
    <section className="flex flex-col items-center py-16 text-center">
      <span aria-hidden className="flex size-20 items-center justify-center rounded-full bg-raised text-ink-muted">
        <UserRound className="size-9" />
      </span>
      <p className="mt-5 text-xl font-bold">로그인하고 대화를 이어가세요</p>
      <p className="mt-1 text-ink-muted">나눈 대화와 대화 프로필이 여기에 모여요.</p>
      <Button variant="accent" className="mt-6 px-10" onClick={() => setLoggedIn(true)}>
        로그인
      </Button>
    </section>
  )
}
