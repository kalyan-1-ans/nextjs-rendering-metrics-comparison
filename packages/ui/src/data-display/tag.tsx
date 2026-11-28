import type { ComponentProps } from 'react'

export function Tag(props: Omit<ComponentProps<'span'>, 'className'>) {
  return (
    <span
      className="inline-flex items-center rounded-[4px] bg-muted px-2 py-0.5 text-xs leading-5 text-muted-foreground"
      {...props}
    />
  )
}
