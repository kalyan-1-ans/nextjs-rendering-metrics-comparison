import type { HeadingProps } from '../typography/heading'
import type { ComponentProps } from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '#lib/utils'

export const headingVariants = cva('font-serif font-normal text-foreground text-balance', {
  variants: {
    size: {
      hero: 'text-hero text-wrap sm:text-hero-desktop',
      title: 'text-3xl leading-tight sm:text-title',
      page: 'text-hero text-wrap sm:text-page',
      section: 'text-section',
      card: 'text-xl leading-snug',
    },
  },
  defaultVariants: { size: 'section' },
})

export type HeadingBaseProps = HeadingProps & Pick<ComponentProps<'h2'>, 'className'>

export function HeadingBase({
  as: Tag = 'h2',
  size,
  preserveLines = false,
  className,
  ...props
}: HeadingBaseProps) {
  return (
    <Tag
      className={cn(headingVariants({ size }), preserveLines && 'whitespace-pre-line', className)}
      {...props}
    />
  )
}
