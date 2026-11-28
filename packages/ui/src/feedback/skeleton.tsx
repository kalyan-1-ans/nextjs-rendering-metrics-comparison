import type { ComponentProps } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'

const skeletonVariants = cva('bg-muted motion-safe:animate-pulse', {
  variants: {
    variant: { text: 'h-2.5', heading: 'h-4' },
    width: { full: 'w-full', half: 'w-1/2' },
  },
  defaultVariants: { variant: 'text', width: 'full' },
})

export type SkeletonProps = Omit<ComponentProps<'div'>, 'children' | 'className' | 'aria-hidden'> &
  VariantProps<typeof skeletonVariants>

export function Skeleton({ variant, width, ...props }: SkeletonProps) {
  return (
    <div
      {...props}
      data-slot="skeleton"
      aria-hidden="true"
      className={skeletonVariants({ variant, width })}
    />
  )
}
