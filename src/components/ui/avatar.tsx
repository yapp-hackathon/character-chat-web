const sizes = {
  sm: 'size-7 text-xs',
  md: 'size-12 text-base',
  lg: 'size-20 text-2xl',
  xl: 'size-24 text-3xl',
}

type AvatarProps = {
  readonly name: string
  readonly size?: keyof typeof sizes
  readonly imageUrl?: string
}

/** 이미지가 들어오기 전까지 쓰는 이니셜 아바타. */
export function Avatar({ name, size = 'md', imageUrl }: AvatarProps) {
  const [failedImage, setFailedImage] = useState<string | undefined>()
  if (imageUrl && failedImage !== imageUrl) {
    return <img src={imageUrl} alt="" aria-hidden onError={() => setFailedImage(imageUrl)} className={`shrink-0 rounded-full bg-raised object-cover object-top ${sizes[size]}`} />
  }
  return (
    <span
      aria-hidden
      className={`flex shrink-0 items-center justify-center rounded-full bg-raised font-bold text-accent-ink ${sizes[size]}`}
    >
      {name.slice(0, 1)}
    </span>
  )
}
import { useState } from 'react'

