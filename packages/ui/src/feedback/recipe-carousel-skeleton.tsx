import type { ComponentProps } from 'react'
import { Skeleton } from './skeleton'

export type RecipeCarouselSkeletonProps = Omit<
  ComponentProps<'div'>,
  'children' | 'className' | 'aria-hidden'
>

export function RecipeCarouselSkeleton(props: RecipeCarouselSkeletonProps) {
  return (
    <div
      {...props}
      data-slot="recipe-carousel-skeleton"
      aria-hidden="true"
      className="flex min-w-0 flex-col gap-6"
    >
      <div className="w-48 max-w-full py-2">
        <Skeleton variant="heading" />
      </div>
      <div className="grid min-w-0 grid-cols-[1fr_2.75rem_2.75rem_1fr] items-center gap-x-3 gap-y-4 lg:grid-cols-[2.75rem_minmax(0,1fr)_2.75rem]">
        <div className="col-span-full row-start-1 grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-1 lg:col-start-2 lg:grid-cols-3">
          {[0, 1, 2].map((index) => (
            <div
              key={index}
              data-slot="recipe-carousel-skeleton-card"
              className={`min-h-72 min-w-0 flex-col items-start gap-3 border border-border bg-card p-4 ${index === 0 ? 'flex' : index === 1 ? 'hidden sm:flex' : 'hidden lg:flex'}`}
            >
              <div className="w-24 max-w-full py-1">
                <Skeleton />
              </div>
              <div className="min-h-14 w-full py-2">
                <Skeleton variant="heading" />
              </div>
              <div className="flex w-full flex-col gap-3 py-1">
                <Skeleton />
                <Skeleton />
                <Skeleton width="half" />
              </div>
              <div className="mt-auto w-28 max-w-full pt-6 pb-2">
                <Skeleton />
              </div>
            </div>
          ))}
        </div>
        <div className="col-start-2 row-start-2 flex size-11 items-center justify-center rounded-full border border-border lg:col-start-1 lg:row-start-1">
          <div className="w-4">
            <Skeleton />
          </div>
        </div>
        <div className="col-start-3 row-start-2 flex size-11 items-center justify-center rounded-full border border-border lg:row-start-1">
          <div className="w-4">
            <Skeleton />
          </div>
        </div>
      </div>
    </div>
  )
}
