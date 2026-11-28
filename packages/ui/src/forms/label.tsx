import type { ComponentProps } from 'react'
import { cn } from '#lib/utils'

export type LabelProps = ComponentProps<'label'>

export function Label({ className, htmlFor, ...props }: LabelProps) {
  return (
    <label
      data-slot="label"
      htmlFor={htmlFor}
      className={cn('text-base leading-6 font-normal sm:text-sm sm:leading-[22px]', className)}
      {...props}
    />
  )
}
