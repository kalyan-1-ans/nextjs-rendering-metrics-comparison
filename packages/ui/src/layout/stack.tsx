import { createElement, type ComponentProps } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '#lib/utils'

const stackVariants = cva('flex', {
  variants: {
    direction: {
      column: 'flex-col',
      row: 'flex-row flex-wrap',
    },
    gap: {
      none: 'gap-0',
      xs: 'gap-2',
      compact: 'gap-3',
      sm: 'gap-3.5',
      controls: 'gap-4',
      field: 'gap-5',
      md: 'gap-6',
      section: 'gap-7 sm:gap-9.5',
      lg: 'gap-8',
      xl: 'gap-12 sm:gap-16',
    },
    align: {
      start: 'items-start',
      center: 'items-center',
      end: 'items-end',
      stretch: 'items-stretch',
    },
    justify: {
      start: 'justify-start',
      between: 'justify-between',
    },
    surface: {
      plain: '',
      outlined: 'border border-border',
      muted: 'bg-muted',
    },
    padding: {
      none: '',
      sm: 'p-4',
      panel: 'p-5 sm:p-8',
    },
    divider: {
      none: '',
      top: 'border-t border-border',
      bottom: 'border-b border-border',
    },
    paddingTop: {
      none: '',
      md: 'pt-6',
    },
    paddingBlock: {
      none: '',
      row: 'py-6 sm:py-8',
    },
  },
  defaultVariants: { direction: 'column', gap: 'md', align: 'stretch' },
})

type StackElement = 'div' | 'article' | 'section' | 'header' | 'aside' | 'label'

export type StackProps<Tag extends StackElement = 'div'> = ComponentProps<Tag> &
  VariantProps<typeof stackVariants> & { as?: Tag }

export function Stack<Tag extends StackElement = 'div'>({
  as,
  gap,
  align,
  direction,
  justify,
  surface,
  padding,
  divider,
  paddingTop,
  paddingBlock,
  className,
  ...props
}: StackProps<Tag>) {
  return createElement(as ?? 'div', {
    ...props,
    className: cn(
      stackVariants({
        gap,
        align,
        direction,
        justify,
        surface,
        padding,
        divider,
        paddingTop,
        paddingBlock,
      }),
      className,
    ),
  })
}
