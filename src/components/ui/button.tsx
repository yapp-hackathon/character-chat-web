import type { ComponentProps } from 'react'

const variants = {
  accent: 'bg-accent text-on-accent',
  outline: 'border border-line text-ink',
}

type ButtonProps = ComponentProps<'button'> & {
  readonly variant?: keyof typeof variants
}

export function Button({ variant = 'outline', className = '', ...props }: ButtonProps) {
  return (
    <button
      type="button"
      className={`inline-flex h-10 shrink-0 items-center justify-center rounded-full px-4 text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-accent-ink active:opacity-80 ${variants[variant]} ${className}`}
      {...props}
    />
  )
}
