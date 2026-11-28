'use client'

import { Field } from '@base-ui/react/field'
import type { ComponentProps } from 'react'
import { cn } from '#lib/utils'

export type TextAreaProps = ComponentProps<'textarea'> & {
  controlSize?: 'default' | 'lg'
}

export function TextArea({
  className,
  controlSize = 'default',
  value,
  defaultValue,
  disabled,
  id,
  name,
  autoFocus,
  readOnly,
  required,
  'aria-describedby': ariaDescribedBy,
  'aria-invalid': ariaInvalid,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  ...props
}: TextAreaProps) {
  return (
    <Field.Control
      render={<textarea {...props} />}
      {...{ value, defaultValue, disabled, id, name, autoFocus, readOnly, required }}
      aria-describedby={ariaDescribedBy}
      aria-invalid={ariaInvalid}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      data-slot="textarea"
      className={cn(
        'block min-h-36 w-full min-w-0 resize-y rounded-lg border border-input bg-transparent px-3 py-2 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive data-invalid:border-destructive',
        controlSize === 'lg' ? 'h-36 px-4 py-3 sm:text-sm' : undefined,
        className,
      )}
    />
  )
}
