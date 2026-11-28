import type { ComponentProps } from 'react'
import { LabelBase } from '../lib/label-base'

export type LabelProps = Omit<ComponentProps<'label'>, 'className'>

export function Label(props: LabelProps) {
  return <LabelBase {...props} />
}
