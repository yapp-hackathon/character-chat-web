import { Screen } from '@/components/ui'
import { me } from '@/data/me'
import { personas } from '@/data/personas'
import { setLoggedIn, useIsLoggedIn } from '@/stores/auth'
import { useCredits } from '@/stores/credits'

import { CloseCharacterList } from './components/close-character-list'
import { CreditBadge } from './components/credit-badge'
import { LoginPrompt } from './components/login-prompt'
import { PersonaList } from './components/persona-list'
import { ProfileSummary } from './components/profile-summary'

export function MyScreen() {
  const isLoggedIn = useIsLoggedIn()
  const credits = useCredits()

  if (!isLoggedIn) {
    return (
      <Screen title="내정보">
        <LoginPrompt />
      </Screen>
    )
  }

  return (
    <Screen title="내정보" action={<CreditBadge credits={credits} />}>
      {/* 구분선은 화면 좌우 여백을 넘겨 끝까지 긋는다 */}
      <div className="-mx-5 divide-y divide-line *:px-5">
        <ProfileSummary user={me} />
        <CloseCharacterList />
        <PersonaList personas={personas} />
        <section className="py-6">
          <button
            type="button"
            onClick={() => setLoggedIn(false)}
            className="text-ink-muted outline-none focus-visible:text-accent-ink active:opacity-70"
          >
            로그아웃
          </button>
        </section>
      </div>
    </Screen>
  )
}
