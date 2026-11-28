import type { TextProps } from '../typography/text'
import { createElement, type ComponentProps } from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '#lib/utils'

export const textVariants = cva('', {
  variants: {
    variant: {
      body: 'text-body',
      caption: 'text-sm leading-relaxed',
      eyebrow: 'text-xs leading-relaxed font-medium tracking-widest uppercase',
    },
    tone: {
      default: 'text-foreground',
      muted: 'text-muted-foreground',
      prose: 'text-prose-foreground',
      accent: 'text-primary',
      error: 'text-destructive',
    },
  },
  defaultVariants: { variant: 'body', tone: 'default' },
})

export type TextElement = 'p' | 'span' | 'div' | 'ul' | 'ol'

export type TextBaseProps<Tag extends TextElement = 'p'> = TextProps<Tag> &
  Pick<ComponentProps<Tag>, 'className'>

export function TextBase<Tag extends TextElement = 'p'>({
  as,
  variant,
  tone,
  measure = 'none',
  className,
  ...props
}: TextBaseProps<Tag>) {
  return createElement(as ?? 'p', {
    ...props,
    className: cn(
      textVariants({ variant, tone }),
      measure === 'prose' && 'max-w-prose',
      measure === 'wide' && 'max-w-3xl',
      as === 'ul' && 'list-disc space-y-1 pl-5 text-base leading-normal',
      as === 'ol' && 'list-decimal space-y-3 pl-5 text-base leading-normal',
      className,
    ),
  })
}
