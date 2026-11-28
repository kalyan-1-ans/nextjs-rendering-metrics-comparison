import type { ComponentProps } from 'react'
import { cn } from '#lib/utils'

export type ContentContainerProps = ComponentProps<'div'> & {
  as?: 'div' | 'main' | 'section'
  width?: 'content' | 'wide'
  divider?: boolean
  paddingBlock?: 'none' | 'section'
}

export function ContentContainer({
  as: Tag = 'div',
  width = 'content',
  divider = false,
  paddingBlock = 'none',
  className,
  ...props
}: ContentContainerProps) {
  return (
    <Tag
      className={cn(
        'mx-auto w-full px-6 sm:px-8',
        divider && 'border-t border-border',
        paddingBlock === 'section' && 'pt-8 pb-12',
        width === 'wide'
          ? 'max-w-[calc(var(--container-wide)+4rem)]'
          : 'max-w-[calc(var(--container-content)+4rem)]',
        className,
      )}
      {...props}
    />
  )
}
