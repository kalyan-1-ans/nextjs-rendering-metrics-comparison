'use client'

import { Field } from '@base-ui/react/field'
import { use, useId, type ComponentProps } from 'react'
import { cn } from '#lib/utils'
import { FormFieldContext } from '#lib/form-field-context'
import { FormField, type FormFieldProps } from './form-field'

export type TextAreaProps = ComponentProps<'textarea'> &
  Pick<FormFieldProps, 'label' | 'invalid' | 'errorMessage'>

export function TextArea({
  label,
  invalid,
  errorMessage,
  className,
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
  const generatedId = useId()
  const controlId = id ?? generatedId
  const inFormField = use(FormFieldContext)
  const control = (
    <Field.Control
      render={<textarea {...props} />}
      {...{ value, defaultValue, disabled, name, autoFocus, readOnly, required }}
      id={controlId}
      aria-describedby={ariaDescribedBy}
      aria-invalid={ariaInvalid}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      data-slot="textarea"
      className={cn(
        'block min-h-36 w-full min-w-0 resize-y rounded-lg border border-input bg-transparent px-3 py-2 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive data-invalid:border-destructive',
        className,
      )}
    />
  )

  return inFormField ? (
    control
  ) : (
    <FormField label={label} htmlFor={controlId} invalid={invalid} errorMessage={errorMessage}>
      {control}
    </FormField>
  )
}
