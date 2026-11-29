import { useId, type ComponentProps, type ReactNode } from 'react'
import { Text } from '../typography/text'

export type CalloutProps = Omit<
  ComponentProps<'aside'>,
  'aria-labelledby' | 'children' | 'className'
> & {
  heading: string
  children: ReactNode
}

export function Callout({ heading, children, ...props }: CalloutProps) {
  const headingId = useId()

  return (
    <aside
      {...props}
      aria-labelledby={headingId}
      className="flex w-full flex-col gap-2 bg-callout-background px-5 py-4 break-words"
    >
      <h2 id={headingId} className="text-[13px] leading-[1.65] font-normal text-primary">
        {heading}
      </h2>
      <Text variant="caption" tone="prose">
        {children}
      </Text>
    </aside>
  )
}
