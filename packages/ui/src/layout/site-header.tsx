import type { ComponentProps, ComponentType, ReactNode } from 'react'
import { SiteLogo } from '../brand/site-logo'
import { SkipLink } from '../accessibility/skip-link'
import { ContentContainerBase as ContentContainer } from '../lib/content-container-base'
import { AccountMenu, type AccountMenuProps } from '../navigation/account-menu'
import { TextLink } from '../navigation/text-link'

export interface NavigationItem {
  label: string
  href: string
}
export type SiteHeaderAccountProps = {
  loginHref?: string
} & (
  | { isLoggedIn: true; account: AccountMenuProps }
  | { isLoggedIn?: false; account?: AccountMenuProps }
)

export type SiteHeaderProps = Omit<ComponentProps<'header'>, 'className'> &
  SiteHeaderAccountProps & {
    links: readonly NavigationItem[]
    currentHref?: string
    homeHref?: string
    linkComponent?: 'a' | ComponentType<ComponentProps<'a'> & { href: string }>
    brand?: ReactNode
    badge?: string
    navigationLabel?: string
    skipLinkLabel?: string
    mainContentId?: string
  }

export function SiteHeader({
  links,
  currentHref,
  homeHref = '/',
  linkComponent: Link = 'a',
  brand = <SiteLogo />,
  badge,
  navigationLabel = 'Main navigation',
  skipLinkLabel = 'Skip to main content',
  mainContentId = 'main-content',
  isLoggedIn,
  account,
  loginHref = '/login',
  ...props
}: SiteHeaderProps) {
  return (
    <header className="border-b border-border py-6 sm:py-8" {...props}>
      <SkipLink href={`#${mainContentId}`}>{skipLinkLabel}</SkipLink>
      <ContentContainer className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <Link href={homeHref} className="flex shrink-0 items-center">
            {brand}
          </Link>
          {badge ? (
            <span className="inline-flex items-center rounded-sm bg-primary px-3 py-1.5 text-sm leading-5 font-semibold text-primary-foreground">
              {badge}
            </span>
          ) : null}
        </div>
        <nav aria-label={navigationLabel} className="w-full min-w-0 sm:w-auto">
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
              {isLoggedIn ? (
                <AccountMenu {...account} />
              ) : (
                <TextLink
                  href={loginHref}
                  linkComponent={Link}
                  aria-current={loginHref === currentHref ? 'page' : undefined}
                >
                  Log in / Sign up
                </TextLink>
              )}
            </li>
          </ul>
        </nav>
      </ContentContainer>
    </header>
  )
}
