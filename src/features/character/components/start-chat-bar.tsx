import { MessageCircle } from 'lucide-react'
import { Link } from 'react-router'

import { chatRoomPath } from '@/constants/routes'

/**
 * 프레임 하단에 붙는 "대화 시작" 버튼. 채팅방으로 보낸다.
 * 높이가 --tab-bar-inset 보다 낮아 Screen 의 하단 여백 안에 들어간다.
 */
export function StartChatBar({ characterId }: { readonly characterId: string }) {
  return (
    <div className="absolute inset-x-0 bottom-0 z-20 bg-surface/80 px-5 pt-3 pb-[calc(env(safe-area-inset-bottom)+16px)] backdrop-blur">
      <Link
        to={chatRoomPath(characterId)}
        className="flex h-13 items-center justify-center gap-2 rounded-2xl bg-accent font-semibold text-on-accent outline-none focus-visible:ring-2 focus-visible:ring-accent-ink"
      >
        <MessageCircle aria-hidden className="size-5" />
        대화 시작
      </Link>
    </div>
  )
}
