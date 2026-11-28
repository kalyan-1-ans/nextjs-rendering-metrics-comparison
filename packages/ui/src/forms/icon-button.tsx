'use client'

import type { VariantProps } from 'class-variance-authority'
import type { ButtonBaseProps } from '../lib/button-base'
import { IconButtonBase, iconButtonVariants } from '../lib/icon-button-base'

export type IconButtonProps = Omit<ButtonBaseProps, 'className'> &
  VariantProps<typeof iconButtonVariants> & { 'aria-label': string }

export function IconButton(props: IconButtonProps) {
  return <IconButtonBase {...props} />
}
