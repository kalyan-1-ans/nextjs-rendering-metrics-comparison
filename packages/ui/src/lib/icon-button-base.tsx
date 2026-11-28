'use client'

import type { IconButtonProps } from '../forms/icon-button'

import { cva } from 'class-variance-authority'
import { ButtonBase, type ButtonBaseProps } from './button-base'
import { mergeClassNames } from '#lib/utils'

export const iconButtonVariants = cva('size-11 p-0', {
  variants: {
    variant: {
      default: 'bg-primary text-primary-foreground hover:bg-primary/80',
      ghost:
        'hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50',
    },
  },
  defaultVariants: { variant: 'default' },
})

export type IconButtonBaseProps = IconButtonProps & Pick<ButtonBaseProps, 'className'>

export function IconButtonBase({
  variant = 'default',
  type = 'button',
  children,
  loading = false,
  className,
  ...props
}: IconButtonBaseProps) {
  return (
    <ButtonBase
      {...props}
      type={type}
      loading={loading}
      className={mergeClassNames(iconButtonVariants({ variant }), className)}
    >
      {loading ? null : children}
    </ButtonBase>
  )
}
