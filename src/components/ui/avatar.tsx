import { useState } from 'react'

const sizes = {
  sm: 'size-7 text-xs',
  md: 'size-12 text-base',
  lg: 'size-20 text-2xl',
  xl: 'size-24 text-3xl',
}

type AvatarProps = {
  readonly name: string
  readonly size?: keyof typeof sizes
  /** 사진 주소. 없으면 이름 첫 글자를 보여 준다. */
  readonly imageUrl?: string
}

/** 동그란 아바타. 사진(imageUrl)이 있으면 사진을, 없으면 이름 첫 글자를 보여 준다. */
export function Avatar({ name, size = 'md', imageUrl }: AvatarProps) {
  const [failedImage, setFailedImage] = useState<string>()
  return (
    <span
      aria-hidden
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-raised font-bold text-accent-ink ${sizes[size]}`}
    >
      {imageUrl && failedImage !== imageUrl ? <img src={imageUrl} onError={() => setFailedImage(imageUrl)} alt="" className="size-full object-cover object-top" /> : name.slice(0, 1)}
    </span>
  )
}
