'use client'

import { Suspense, type ComponentProps } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

type ActiveLinkProps = ComponentProps<'a'> & { href: string }

function ActiveLinkContent({ href, ...props }: ActiveLinkProps) {
  const pathname = usePathname()
  const currentHref = pathname.startsWith('/recipes/') ? '/' : pathname

  return <Link {...props} href={href} aria-current={href === currentHref ? 'page' : undefined} />
}

export function ActiveLink(props: ActiveLinkProps) {
  return (
    <Suspense fallback={<Link {...props} />}>
      <ActiveLinkContent {...props} />
    </Suspense>
  )
}
