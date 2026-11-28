import type { ComponentProps } from 'react'

export type BrandWordmarkProps = Omit<ComponentProps<'span'>, 'children' | 'className'> & {
  children?: string
}

export function BrandWordmark({ children = 'Small bites.', ...props }: BrandWordmarkProps) {
  return (
    <span
      className="whitespace-nowrap font-serif text-2xl leading-tight text-foreground"
      {...props}
    >
      {children}
    </span>
  )
}
