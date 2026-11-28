import type { ComponentProps } from 'react'
import { Text } from '../typography/text'

export type StatusMessageProps = Omit<
  ComponentProps<'output'>,
  'className' | 'role' | 'aria-live' | 'aria-atomic'
>

export function StatusMessage({ children, ...props }: StatusMessageProps) {
  return (
    <output
      {...props}
      data-slot="status-message"
      aria-live="polite"
      aria-atomic="true"
      className="block"
    >
      <Text as="span" tone="muted">
        {children}
      </Text>
    </output>
  )
}
