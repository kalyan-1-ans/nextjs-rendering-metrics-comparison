'use client'

import type { ComponentProps } from 'react'
import { Toggle as TogglePrimitive } from '@base-ui/react/toggle'
import { mergeClassNames } from '#lib/utils'

export type ToggleButtonProps = Omit<
  TogglePrimitive.Props,
  'aria-pressed' | 'nativeButton' | 'render' | 'value'
> &
  Pick<ComponentProps<'button'>, 'value'>

export function ToggleButton({
  className,
  children,
  form,
  type = 'button',
  value,
  ...props
}: ToggleButtonProps) {
  return (
    <TogglePrimitive
      {...props}
      value={value === undefined ? undefined : String(value)}
      render={
        <button form={form} type={type} value={value}>
          {children}
        </button>
      }
      data-slot="toggle-button"
      className={mergeClassNames(
        'inline-flex min-h-11 w-fit shrink-0 cursor-pointer items-center justify-center rounded-none border border-border bg-background px-5 py-2 text-sm font-medium whitespace-nowrap text-foreground transition-colors outline-none select-none enabled:hover:bg-muted focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background data-disabled:cursor-not-allowed data-disabled:opacity-50 data-pressed:border-primary data-pressed:bg-primary data-pressed:text-primary-foreground data-pressed:enabled:hover:bg-primary/80',
        className,
      )}
    />
  )
}
