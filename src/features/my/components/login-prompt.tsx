import { UserRound } from 'lucide-react'

import { Button, Screen } from '@/components/ui'
import { setLoggedIn } from '@/stores/auth'

export function LoginPrompt({ forChat = false }: { readonly forChat?: boolean }) {
  return (
    <Screen title={forChat ? '채팅' : '내정보'}>
      <section className="flex flex-col items-center py-16 text-center">
        <span aria-hidden className="flex size-20 items-center justify-center rounded-full bg-raised text-ink-muted">
          <UserRound className="size-9" />
        </span>
        <p className="mt-5 text-xl font-bold">{forChat ? '로그인하고 채팅을 시작하세요' : '로그인하고 대화를 이어가세요'}</p>
        <p className="mt-1 text-ink-muted">
          {forChat ? '새 대화를 시작하거나 이전 대화를 이어갈 수 있어요.' : '나눈 대화와 대화 프로필이 여기에 모여요.'}
        </p>
        <Button variant="accent" className="mt-6 px-10" onClick={() => setLoggedIn(true)}>
          로그인
        </Button>
      </section>
    </Screen>
  )
}
