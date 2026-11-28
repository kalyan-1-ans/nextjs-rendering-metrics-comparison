'use client'

import * as React from 'react'
import { Input as InputPrimitive } from '@base-ui/react/input'
import { cn } from '#lib/utils'

export type TextInputProps = React.ComponentProps<'input'> & {
  controlSize?: 'default' | 'lg'
}

function TextInput({ className, type, controlSize = 'default', ...props }: TextInputProps) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        'h-11 w-full min-w-0 rounded-lg border border-input bg-transparent px-3 py-2 text-base transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive data-invalid:border-destructive  dark:bg-input/30 dark:disabled:bg-input/80',
        controlSize === 'lg' ? 'h-13 px-4 py-3 sm:h-12 sm:text-sm' : undefined,
        className,
      )}
      {...props}
    />
  )
}

export { TextInput }
