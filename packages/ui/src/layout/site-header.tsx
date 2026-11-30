import type { ComponentProps, ReactNode } from 'react'
import { SiteLogo } from '../brand/site-logo'
import { SkipLink } from '../accessibility/skip-link'
import { ContentContainerBase as ContentContainer } from '../lib/content-container-base'
import { SiteHeaderAccount, type SiteHeaderAccountProps } from './site-header-account'

export interface NavigationItem {
  label: string
  href: string
}
export type SiteHeaderAuthProps = Pick<
  SiteHeaderAccountProps,
  'isLoadingAuth' | 'initial' | 'onSignOut'
> & { isLoggedIn?: boolean }

export type SiteHeaderProps = Omit<ComponentProps<'header'>, 'className'> &
  SiteHeaderAuthProps & {
    links: readonly NavigationItem[]
    currentHref?: string
    linkComponent?: SiteHeaderAccountProps['linkComponent']
    siteName?: string
    badge?: string
    account?: ReactNode
  }

export function SiteHeader({
  links,
  currentHref,
  linkComponent: Link = 'a',
  siteName,
  badge,
  account,
  isLoggedIn,
  initial,
  onSignOut,
  isLoadingAuth = false,
  ...props
}: SiteHeaderProps) {
  // Keep the auth flag available to consumers without requiring a discriminated prop type.
  void isLoggedIn

  return (
    <header className="border-b border-border py-6 sm:py-8" {...props}>
      <SkipLink href="#main-content">Skip to main content</SkipLink>
      <ContentContainer className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <Link href="/" className="flex shrink-0 items-center">
            <SiteLogo>{siteName}</SiteLogo>
          </Link>
          {badge ? (
            <span className="inline-flex items-center rounded-sm bg-primary px-3 py-1.5 text-sm leading-5 font-semibold text-primary-foreground">
              {badge}
            </span>
          ) : null}
        </div>
        <nav aria-label="Main navigation" className="w-full min-w-0 sm:w-auto">
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-3 text-sm sm:gap-x-6">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={href === currentHref ? 'page' : undefined}
                  className="text-muted-foreground underline-offset-8 hover:text-primary hover:underline aria-[current=page]:text-primary aria-[current=page]:underline"
                >
                  {label}
                </Link>
              </li>
            ))}
            <li className="ml-auto sm:ml-0">
              {account ?? (
                <SiteHeaderAccount
                  currentHref={currentHref}
                  linkComponent={Link}
                  isLoadingAuth={isLoadingAuth}
                  initial={initial}
                  onSignOut={onSignOut}
                />
              )}
            </li>
          </ul>
        </nav>
      </ContentContainer>
    </header>
  )
}
