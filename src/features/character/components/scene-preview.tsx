import { Avatar } from '@/components/ui'
import type { Character, CharacterDetail } from '@/types/character'

import { DetailSection } from './detail-section'

type ScenePreviewProps = {
  readonly character: Character
  readonly detail: CharacterDetail
}

/** 대화를 시작하면 펼쳐질 첫 장면 미리보기: 상황을 알려 주는 지문과 캐릭터의 첫 말. */
export function ScenePreview({ character, detail }: ScenePreviewProps) {
  return (
    <DetailSection title="첫 장면 미리보기">
      <p className="rounded-2xl bg-raised px-4 py-3 text-sm leading-relaxed text-ink-muted">{detail.scene}</p>
      <div className="mt-4 flex items-start gap-2">
        <Avatar name={character.name} size="sm" imageUrl={character.imageUrl} />
        <div className="min-w-0">
          <p className="text-xs font-semibold text-ink-muted">{character.name}</p>
          <p className="mt-1 w-fit max-w-full rounded-2xl rounded-tl-sm bg-raised px-4 py-3 leading-relaxed">
            {detail.greeting}
          </p>
        </div>
      </div>
    </DetailSection>
  )
}
