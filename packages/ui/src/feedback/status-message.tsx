import type { ComponentProps } from 'react'
import { Text } from '../typography/text'
import { cn } from '#lib/utils'

export type StatusMessageProps = Omit<
  ComponentProps<'output'>,
  'role' | 'aria-live' | 'aria-atomic'
>

export function StatusMessage({ children, className, ...props }: StatusMessageProps) {
  return (
    <output
      {...props}
      data-slot="status-message"
      aria-live="polite"
      aria-atomic="true"
      className={cn('block', className)}
    >
      <Text as="span" tone="muted">
        {children}
      </Text>
    </output>
  )
}
