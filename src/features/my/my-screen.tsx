import { CreditBadge } from '@/components/navigation/credit-badge'
import { Screen } from '@/components/ui'
import { me } from '@/data/me'
import { setLoggedIn, useIsLoggedIn } from '@/stores/auth'

import { ArchivePreview } from './components/archive-preview'
import { FavoriteCharacter } from './components/favorite-character'
import { LoginPrompt } from './components/login-prompt'
import { ProfileSummary } from './components/profile-summary'

export function MyScreen() {
  const isLoggedIn = useIsLoggedIn()

  if (!isLoggedIn) {
    return (
      <Screen title="내정보">
        <LoginPrompt />
      </Screen>
    )
  }

  return (
    <Screen title="내정보" action={<CreditBadge />}>
      {/* 구분선은 화면 좌우 여백을 넘겨 끝까지 긋는다 */}
      <div className="-mx-5 divide-y divide-line *:px-5">
        <ProfileSummary user={me} />
        <FavoriteCharacter />
        <ArchivePreview />
        <section className="py-6">
          <button
            type="button"
            onClick={() => setLoggedIn(false)}
            className="-mx-2 -my-1 rounded-lg px-2 py-1 text-ink-muted underline underline-offset-4 outline-none transition-colors duration-150 hover:bg-ink/10 hover:text-ink focus-visible:text-accent-ink active:opacity-70"
          >
            로그아웃
          </button>
        </section>
      </div>
    </Screen>
  )
}
