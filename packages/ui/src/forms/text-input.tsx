'use client'

import type { ComponentProps } from 'react'
import { TextInputBase } from '../lib/text-input-base'
import type { FormFieldProps } from './form-field'

export type TextInputProps = Omit<ComponentProps<'input'>, 'className'> &
  Pick<FormFieldProps, 'label' | 'invalid' | 'errorMessage'>

export function TextInput(props: TextInputProps) {
  return <TextInputBase {...props} />
}
