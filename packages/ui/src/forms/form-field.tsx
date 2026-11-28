'use client'

import type { ComponentProps, ReactNode } from 'react'
import { Field } from '@base-ui/react/field'
import { Fieldset } from '@base-ui/react/fieldset'
import { cn } from '#lib/utils'
import { FormFieldContext } from '#lib/form-field-context'
import { labelClasses } from '#lib/label-styles'
import { LabelBase as Label } from '../lib/label-base'

type ValidationProps = {
  invalid?: boolean
  errorMessage?: string
}

export type FormFieldProps = ValidationProps &
  (
    | (Omit<ComponentProps<'div'>, 'className'> & {
        label?: ReactNode
        htmlFor?: string
        legend?: never
      })
    | (Omit<ComponentProps<'fieldset'>, 'className'> & {
        legend: Exclude<ReactNode, undefined>
        label?: never
        htmlFor?: never
      })
  )

const fieldClasses = 'flex min-w-0 flex-col gap-2'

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
      ...fieldsetProps
    } = props
    return (
      <Fieldset.Root data-slot="form-field" className="min-w-0" {...fieldsetProps}>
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
    ...fieldProps
  } = props
  return (
    <Field.Root data-slot="form-field" invalid={invalid} className={fieldClasses} {...fieldProps}>
      {label !== undefined && label !== null ? (
        <Field.Label htmlFor={htmlFor} render={<Label />}>
          {label}
        </Field.Label>
      ) : null}
      <FormFieldContext value>{children}</FormFieldContext>
      <FieldError invalid={invalid} errorMessage={errorMessage} />
    </Field.Root>
  )
}
