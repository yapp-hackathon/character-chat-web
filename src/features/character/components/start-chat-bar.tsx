import { MessageCircle } from 'lucide-react'
import { Link } from 'react-router'

import { ComingSoon } from '@/components/ui'
import { chatRoomPath } from '@/constants/routes'
import { getChatRoomForCharacter } from '@/data/chat-rooms'
import { useIsLoggedIn } from '@/stores/auth'

const button = 'flex h-13 w-full items-center justify-center gap-2 rounded-2xl font-semibold'

/**
 * 프레임 하단에 붙는 "대화 시작" 버튼. 그 캐릭터의 채팅방으로 보낸다.
 * 공개된 채팅방이 없으면 이동 링크 대신 비활성 버튼을 보여 준다.
 * 높이가 --tab-bar-inset 보다 낮아 Screen 의 하단 여백 안에 들어간다.
 */
type StartChatBarProps = {
  readonly characterId: string
  /** 버튼을 눌렀을 때. 갈 채팅방 주소를 넘긴다. 실제 이동(진입 연출 포함)은 화면이 한다. */
  readonly onStart: (path: string) => void
}

export function StartChatBar({ characterId, onStart }: StartChatBarProps) {
  const room = getChatRoomForCharacter(characterId)
  const isLoggedIn = useIsLoggedIn()

  return (
    <div className="absolute inset-x-0 bottom-0 z-20 bg-surface/80 px-5 pt-3 pb-[calc(env(safe-area-inset-bottom)+16px)] backdrop-blur">
      {room ? (
        <Link
          to={chatRoomPath(room.id)}
          onClick={event => {
            // 로그인 전에는 진입 연출 없이 해당 주소의 로그인 안내로 이동한다.
            if (!isLoggedIn || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
            event.preventDefault()
            onStart(chatRoomPath(room.id))
          }}
          className={`${button} bg-accent text-on-accent outline-none focus-visible:ring-2 focus-visible:ring-accent-ink`}
        >
          <MessageCircle aria-hidden className="size-5" />
          {isLoggedIn ? '대화 시작' : '로그인하고 대화 시작'}
        </Link>
      ) : (
        <button type="button" disabled className={`${button} bg-raised text-ink-muted`}>
          <ComingSoon className="text-sm tracking-wide" />
        </button>
      )}
    </div>
  )
}
