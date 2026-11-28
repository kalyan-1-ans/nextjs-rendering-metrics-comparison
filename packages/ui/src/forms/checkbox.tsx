'use client'

import { use, useId } from 'react'
import { Checkbox as CheckboxPrimitive } from '@base-ui/react/checkbox'
import { Field } from '@base-ui/react/field'
import { FormFieldContext } from '#lib/form-field-context'
import { cn, mergeClassNames } from '#lib/utils'
import { CheckIcon, MinusIcon } from 'lucide-react'
import { Label } from './label'

export type CheckboxProps = CheckboxPrimitive.Root.Props

const labelClassName =
  'min-w-0 cursor-pointer peer-data-disabled:cursor-not-allowed peer-data-disabled:opacity-50'

function Checkbox({ children, id, className, ...props }: CheckboxProps) {
  const generatedId = useId()
  const inFormField = use(FormFieldContext)
  const hasLabel = children !== undefined && children !== null
  const controlId = id ?? generatedId
  const control = (
    <CheckboxPrimitive.Root
      id={hasLabel ? controlId : id}
      data-slot="checkbox"
      className={mergeClassNames(
        cn(
          'peer relative flex size-4 shrink-0 items-center justify-center rounded-[4px] border border-input transition-colors outline-none after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background data-disabled:cursor-not-allowed data-disabled:opacity-50 aria-invalid:border-destructive data-invalid:border-destructive dark:bg-input/30 data-checked:border-primary data-checked:aria-invalid:border-destructive data-checked:data-invalid:border-destructive data-checked:bg-primary data-checked:text-primary-foreground dark:data-checked:bg-primary',
          hasLabel && 'mt-1',
        ),
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current transition-none [&>svg]:size-3.5"
      >
        {props.indeterminate ? <MinusIcon aria-hidden="true" /> : <CheckIcon aria-hidden="true" />}
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )

  if (!hasLabel) {
    return control
  }

  const labeledControl = (
    <span data-slot="checkbox-field" className="inline-flex max-w-full items-start gap-2">
      {control}
      {inFormField ? (
        <Field.Label render={<Label />} className={labelClassName}>
          {children}
        </Field.Label>
      ) : (
        <Label htmlFor={controlId} className={labelClassName}>
          {children}
        </Label>
      )}
    </span>
  )

  return inFormField ? <Field.Item>{labeledControl}</Field.Item> : labeledControl
}

export { Checkbox }
