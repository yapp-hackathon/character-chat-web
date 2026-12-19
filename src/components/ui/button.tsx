import type { ComponentProps } from 'react'

const variants = {
  accent: 'bg-accent text-on-accent',
  outline: 'border border-line text-ink',
}

// 높이 · 모서리 · 글자 크기는 Seed Design Action Button 의 small / medium / large 를 따른다.
const sizes = {
  small: 'h-9 rounded-lg px-3.5 text-sm',
  medium: 'h-10 rounded-lg px-4 text-sm',
  large: 'h-13 rounded-xl px-5 text-base',
}

type ButtonProps = ComponentProps<'button'> & {
  readonly variant?: keyof typeof variants
  readonly size?: keyof typeof sizes
}

export function Button({ variant = 'outline', size = 'medium', className = '', ...props }: ButtonProps) {
  return (
    <button
      type="button"
      className={`inline-flex shrink-0 items-center justify-center font-bold outline-none focus-visible:ring-2 focus-visible:ring-accent-ink active:opacity-80 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    />
  )
}
