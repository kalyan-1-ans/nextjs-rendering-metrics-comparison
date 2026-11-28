import type { ComponentProps } from 'react'
import type { VariantProps } from 'class-variance-authority'
import { TextBase, textVariants, type TextElement } from '../lib/text-base'

export type TextProps<Tag extends TextElement = 'p'> = Omit<ComponentProps<Tag>, 'className'> &
  VariantProps<typeof textVariants> & {
    as?: Tag
    measure?: 'none' | 'prose' | 'wide'
  }

export function Text<Tag extends TextElement = 'p'>(props: TextProps<Tag>) {
  return <TextBase {...props} />
}
