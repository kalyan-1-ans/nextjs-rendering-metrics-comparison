'use client'

import type { ComponentProps, ReactNode } from 'react'
import { Field } from '@base-ui/react/field'
import { Fieldset } from '@base-ui/react/fieldset'
import { cn } from '#lib/utils'
import { FormFieldContext } from '#lib/form-field-context'

type ValidationProps = {
  invalid?: boolean
  errorMessage?: string
}

export type FormFieldProps = ValidationProps &
  (
    | (ComponentProps<'div'> & { label?: ReactNode; htmlFor?: string; legend?: never })
    | (ComponentProps<'fieldset'> & {
        legend: Exclude<ReactNode, undefined>
        label?: never
        htmlFor?: never
      })
  )

const fieldClasses = 'flex min-w-0 flex-col gap-2'
const labelClasses = 'text-base leading-6 font-normal sm:text-sm sm:leading-[22px]'

function FieldError({ invalid, errorMessage }: ValidationProps) {
  return invalid && errorMessage ? (
    <Field.Error match className="text-sm leading-relaxed text-destructive" role="alert">
      {errorMessage}
    </Field.Error>
  ) : null
}

export function FormField(props: FormFieldProps) {
  if (props.legend !== undefined) {
    const {
      legend,
      label: _label,
      htmlFor: _htmlFor,
      invalid = Boolean(props.errorMessage),
      errorMessage,
      children,
      className,
      ...fieldsetProps
    } = props
    return (
      <Fieldset.Root data-slot="form-field" className={cn('min-w-0', className)} {...fieldsetProps}>
        <Fieldset.Legend render={<legend />} className={cn(labelClasses, 'mb-2')}>
          {legend}
        </Fieldset.Legend>
        <Field.Root invalid={invalid} className={fieldClasses}>
          <FormFieldContext value>{children}</FormFieldContext>
          <FieldError invalid={invalid} errorMessage={errorMessage} />
        </Field.Root>
      </Fieldset.Root>
    )
  }

  const {
    label,
    htmlFor,
    legend: _legend,
    invalid = Boolean(props.errorMessage),
    errorMessage,
    children,
    className,
    ...fieldProps
  } = props
  return (
    <Field.Root
      data-slot="form-field"
      invalid={invalid}
      className={cn(fieldClasses, className)}
      {...fieldProps}
    >
      {label !== undefined && label !== null ? (
        <Field.Label htmlFor={htmlFor} className={labelClasses}>
          {label}
        </Field.Label>
      ) : null}
      <FormFieldContext value>{children}</FormFieldContext>
      <FieldError invalid={invalid} errorMessage={errorMessage} />
    </Field.Root>
  )
}
