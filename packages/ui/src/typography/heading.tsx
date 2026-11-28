import type { ComponentProps } from 'react'
import type { VariantProps } from 'class-variance-authority'
import { HeadingBase, headingVariants } from '../lib/heading-base'

export type HeadingProps = Omit<ComponentProps<'h2'>, 'className'> &
  VariantProps<typeof headingVariants> & {
    as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
    preserveLines?: boolean
  }

export function Heading(props: HeadingProps) {
  return <HeadingBase {...props} />
}
