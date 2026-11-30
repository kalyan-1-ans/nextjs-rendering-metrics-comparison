import type { ComponentProps } from 'react'
import { Skeleton } from './skeleton'

export type SelectionFormSkeletonGroup = {
  /** Number of option placeholders to show. */
  optionCount: number
  /** Shape of the option placeholders. */
  optionStyle: 'pill' | 'rectangle'
}

export type SelectionFormSkeletonProps = Omit<
  ComponentProps<'div'>,
  'children' | 'className' | 'aria-hidden'
> & {
  /** The number and visual shape of each selection group. */
  groups: readonly SelectionFormSkeletonGroup[]
}

const optionWidths = {
  pill: ['w-32', 'w-44', 'w-56', 'w-36', 'w-48'],
  rectangle: ['w-40', 'w-40', 'w-48', 'w-44', 'w-52'],
} as const

const optionStyles = {
  pill: 'rounded-full px-6',
  rectangle: 'px-5',
} as const

export function SelectionFormSkeleton({ groups, ...props }: SelectionFormSkeletonProps) {
  return (
    <div
      {...props}
      data-slot="selection-form-skeleton"
      aria-hidden="true"
      className="flex flex-col gap-8"
    >
      <div className="flex flex-col gap-4">
        <div className="w-3/5 py-1">
          <Skeleton variant="heading" />
        </div>
        <div className="flex max-w-3xl flex-col gap-3">
          <Skeleton />
          <div className="w-1/2">
            <Skeleton />
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-5">
        {groups.map((group, groupIndex) => (
          <div key={groupIndex} className="flex flex-col gap-3">
            <div className="w-32 py-1">
              <Skeleton />
            </div>
            <div className="flex flex-wrap gap-2">
              {Array.from({ length: group.optionCount }, (_, optionIndex) => (
                <div
                  key={optionIndex}
                  className={`flex h-12 ${optionWidths[group.optionStyle][optionIndex % optionWidths[group.optionStyle].length]} items-center justify-center border border-border ${optionStyles[group.optionStyle]}`}
                >
                  <div className="w-1/2">
                    <Skeleton />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
