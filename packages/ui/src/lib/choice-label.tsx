'use client'

import type { ComponentProps } from 'react'
import { Field } from '@base-ui/react/field'
import { cn } from '#lib/utils'

export function ChoiceLabel({ children, className, ...props }: ComponentProps<'label'>) {
  return (
    <Field.Item>
      <Field.Label
        className={cn('flex items-center gap-2 text-sm leading-6 select-none', className)}
        {...props}
      >
        {children}
      </Field.Label>
    </Field.Item>
  )
}
