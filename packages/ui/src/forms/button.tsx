'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import { ButtonBase, type ButtonBaseProps } from '../lib/button-base'
import { mergeClassNames } from '#lib/utils'

const buttonVariants = cva(
  'h-11 gap-2 px-5 max-sm:w-full has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/80',
        outline:
          'border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

export type ButtonProps = ButtonBaseProps & VariantProps<typeof buttonVariants>

function Button({ className, variant = 'default', ...props }: ButtonProps) {
  return (
    <ButtonBase className={mergeClassNames(buttonVariants({ variant }), className)} {...props} />
  )
}

export { Button, buttonVariants }
