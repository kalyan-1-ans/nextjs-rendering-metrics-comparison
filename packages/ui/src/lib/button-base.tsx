'use client'

import { Button as ButtonPrimitive } from '@base-ui/react/button'
import { Spinner } from '../feedback/spinner'
import { mergeClassNames } from './utils'

const buttonBaseClassName =
  "group/button inline-flex shrink-0 cursor-pointer items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:not-aria-[haspopup]:translate-y-px data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"

export type ButtonBaseProps = Omit<ButtonPrimitive.Props, 'focusableWhenDisabled'> & {
  loading?: boolean
}

export function ButtonBase({
  children,
  className,
  loading = false,
  disabled,
  'aria-busy': ariaBusy,
  ...props
}: ButtonBaseProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={mergeClassNames(buttonBaseClassName, className)}
      {...props}
      disabled={disabled || loading}
      focusableWhenDisabled={loading}
      aria-busy={loading || ariaBusy}
    >
      {loading ? <Spinner aria-hidden="true" /> : null}
      {children}
    </ButtonPrimitive>
  )
}
