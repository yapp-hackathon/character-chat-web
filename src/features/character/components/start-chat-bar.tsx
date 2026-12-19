import { MessageCircle } from 'lucide-react'
import { Link } from 'react-router'

import { chatRoomPath } from '@/constants/routes'
import { isCharacterOpen } from '@/data/character-availability'
import { chatRooms } from '@/data/chat-rooms'

const button = 'flex h-13 w-full items-center justify-center gap-2 rounded-2xl font-semibold'

/**
 * 프레임 하단에 붙는 "대화 시작" 버튼. 그 캐릭터의 채팅방으로 보낸다.
 * 아직 열리지 않은 캐릭터는 눌리지 않는 "COMING SOON" 으로, 열렸지만 채팅방이 없는 캐릭터는 "대화 준비 중" 으로 바뀐다.
 * 높이가 --tab-bar-inset 보다 낮아 Screen 의 하단 여백 안에 들어간다.
 */
type StartChatBarProps = {
  readonly characterId: string
  /** 버튼을 눌렀을 때. 갈 채팅방 주소를 넘긴다. 실제 이동(진입 연출 포함)은 화면이 한다. */
  readonly onStart: (path: string) => void
}

export function StartChatBar({ characterId, onStart }: StartChatBarProps) {
  const open = isCharacterOpen(characterId)
  const room = open ? chatRooms.find(item => item.characterId === characterId) : undefined

  return (
    <div className="absolute inset-x-0 bottom-0 z-20 bg-surface/80 px-5 pt-3 pb-[calc(env(safe-area-inset-bottom)+16px)] backdrop-blur">
      {room ? (
        <Link
          to={chatRoomPath(room.id)}
          onClick={event => {
            // 새 탭으로 열기(보조 키 · 가운데 버튼)는 브라우저에 맡긴다.
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
            event.preventDefault()
            onStart(chatRoomPath(room.id))
          }}
          className={`${button} bg-accent text-on-accent outline-none focus-visible:ring-2 focus-visible:ring-accent-ink`}
        >
          <MessageCircle aria-hidden className="size-5" />
          대화 시작
        </Link>
      ) : (
        <button type="button" disabled className={`${button} bg-raised text-ink-muted`}>
          {open ? '대화 준비 중이에요' : 'COMING SOON · 곧 만나요'}
        </button>
      )}
    </div>
  )
}
