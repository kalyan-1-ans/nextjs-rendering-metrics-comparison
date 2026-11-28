import type { ComponentProps } from 'react'
import { cn } from '#lib/utils'
import { labelClasses } from '#lib/label-styles'

export type LabelProps = ComponentProps<'label'>

export function Label({ className, htmlFor, ...props }: LabelProps) {
  return (
    <label data-slot="label" htmlFor={htmlFor} className={cn(labelClasses, className)} {...props} />
  )
}
