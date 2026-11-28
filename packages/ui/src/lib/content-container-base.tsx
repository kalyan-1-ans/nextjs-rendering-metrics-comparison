import type { ContentContainerProps } from '../layout/content-container'
import type { ComponentProps } from 'react'
import { cn } from '#lib/utils'

export type ContentContainerBaseProps = ContentContainerProps &
  Pick<ComponentProps<'div'>, 'className'>

export function ContentContainerBase({
  as: Tag = 'div',
  width = 'content',
  divider = false,
  paddingBlock = 'none',
  className,
  ...props
}: ContentContainerBaseProps) {
  return (
    <Tag
      className={cn(
        'mx-auto w-full px-4 max-sm:[[data-slot=content-container]_&]:px-0 sm:px-8',
        divider && 'border-t border-border',
        paddingBlock === 'section' && 'pt-8 pb-12',
        width === 'wide'
          ? 'max-w-[calc(var(--container-wide)+4rem)]'
          : 'max-w-[calc(var(--container-content)+4rem)]',
        className,
      )}
      {...props}
      data-slot="content-container"
    />
  )
}
