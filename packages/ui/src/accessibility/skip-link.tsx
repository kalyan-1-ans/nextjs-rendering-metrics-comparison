import type { ComponentProps } from 'react'

export function SkipLink({
  href = '#main-content',
  children = 'Skip to main content',
  ...props
}: Omit<ComponentProps<'a'>, 'className'>) {
  return (
    <a
      href={href}
      className="sr-only z-100 bg-primary px-4 py-3 text-primary-foreground focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      {...props}
    >
      {children}
    </a>
  )
}
