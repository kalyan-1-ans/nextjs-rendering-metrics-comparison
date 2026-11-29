import type { ComponentProps } from 'react'
import { Skeleton } from '../feedback/skeleton'

export type RecipeTeaserSkeletonProps = Omit<
  ComponentProps<'div'>,
  'children' | 'className' | 'aria-hidden'
>

export function RecipeTeaserSkeleton(props: RecipeTeaserSkeletonProps) {
  return (
    <div
      {...props}
      data-slot="recipe-teaser-skeleton"
      aria-hidden="true"
      className="flex flex-col gap-6"
    >
      {[0, 1].map((item) => (
        <div key={item} className="flex flex-col items-start gap-3 border-t pt-6">
          <div className="w-32 py-1">
            <Skeleton />
          </div>
          <div className="flex w-full flex-col gap-2">
            <div className="py-3">
              <Skeleton variant="heading" width="half" />
            </div>
            <div className="flex w-full max-w-md flex-col gap-3 py-2">
              <Skeleton />
              <Skeleton width="half" />
            </div>
          </div>
          <div className="w-28 py-2">
            <Skeleton />
          </div>
        </div>
      ))}
    </div>
  )
}
