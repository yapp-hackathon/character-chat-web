import { Heart } from 'lucide-react'
import { useState } from 'react'

import type { Character } from '@/types/character'

import { formatCount } from '../character-detail-data'

type CharacterHeroProps = {
  readonly character: Character
  /** 있으면 사진 위에 좋아요 버튼을 둔다. */
  readonly likeCount?: number
  /** true 가 되면 사진으로 천천히 다가간다(채팅방 진입 연출). */
  readonly zooming?: boolean
}

/**
 * 상세 맨 위의 큰 사진. 화면 좌우 여백 없이 꽉 채우고, 아래쪽은 바탕색으로 풀려서 이름이 겹쳐 올라온다.
 * 정사각형으로 둔다. 더 길면 첫 화면에서 이름과 태그가 "대화 시작" 버튼 뒤로 밀린다.
 * 사진(imageUrl)이 아직 없는 캐릭터는 같은 자리에 이니셜을 둔다. 좋아요는 저장하지 않고 화면에서만 켜고 끈다.
 */
export function CharacterHero({ character, likeCount, zooming = false }: CharacterHeroProps) {
  const [liked, setLiked] = useState(false)
  const zoom = `transition-transform duration-500 ease-in motion-reduce:transition-none ${zooming ? 'scale-125' : ''}`

  return (
    <div className="relative -mx-5 aspect-square overflow-hidden bg-raised">
      {character.imageUrl ? (
        <img src={character.imageUrl} fetchPriority="high" alt={character.name} className={`size-full object-cover ${zoom}`} />
      ) : (
        <span aria-hidden className={`flex size-full items-center justify-center text-8xl font-bold text-accent-ink ${zoom}`}>
          {character.name.slice(0, 1)}
        </span>
      )}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-surface to-transparent" />
      {likeCount !== undefined && (
        <button
          type="button"
          aria-pressed={liked}
          onClick={() => setLiked(!liked)}
          className="absolute top-4 right-4 flex h-9 items-center gap-1.5 rounded-full bg-surface/80 px-3 text-sm font-semibold backdrop-blur outline-none focus-visible:ring-2 focus-visible:ring-accent-ink"
        >
          <Heart aria-hidden className={`size-4 ${liked ? 'fill-accent-ink text-accent-ink' : ''}`} />
          <span className="sr-only">좋아요</span>
          <span className="tabular-nums">{formatCount(likeCount + (liked ? 1 : 0))}</span>
        </button>
      )}
    </div>
  )
}
