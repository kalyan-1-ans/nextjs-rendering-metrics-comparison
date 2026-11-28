import type { LabelProps } from '../forms/label'
import type { ComponentProps } from 'react'
import { cn } from '#lib/utils'
import { labelClasses } from '#lib/label-styles'

export type LabelBaseProps = LabelProps & Pick<ComponentProps<'label'>, 'className'>

export function LabelBase({ className, htmlFor, ...props }: LabelBaseProps) {
  return (
    <label data-slot="label" htmlFor={htmlFor} className={cn(labelClasses, className)} {...props} />
  )
}
