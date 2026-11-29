import type { ComponentProps, ComponentType } from 'react'

export type TextLinkProps = Omit<ComponentProps<'a'>, 'className' | 'target'> & {
  href: string
  linkComponent?: 'a' | ComponentType<ComponentProps<'a'> & { href: string }>
}

export function TextLink({ children, linkComponent: Link = 'a', ...props }: TextLinkProps) {
  return (
    <Link
      className="text-primary no-underline decoration-primary/40 underline-offset-4 transition-colors hover:underline hover:decoration-primary"
      {...props}
    >
      {children}
    </Link>
  )
}
