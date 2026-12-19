const sizes = {
  sm: 'size-7 text-xs',
  md: 'size-12 text-base',
  lg: 'size-20 text-2xl',
  xl: 'size-24 text-3xl',
}

type AvatarProps = {
  readonly name: string
  readonly size?: keyof typeof sizes
}

/** 이미지가 들어오기 전까지 쓰는 이니셜 아바타. */
export function Avatar({ name, size = 'md' }: AvatarProps) {
  return (
    <span
      aria-hidden
      className={`flex shrink-0 items-center justify-center rounded-full bg-raised font-bold text-accent-ink ${sizes[size]}`}
    >
      {name.slice(0, 1)}
    </span>
  )
}
