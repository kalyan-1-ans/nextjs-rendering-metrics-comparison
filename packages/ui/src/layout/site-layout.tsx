import type { ComponentProps, ReactNode } from 'react'
import { SiteHeader, type SiteHeaderProps, type SiteHeaderAuthProps } from './site-header'
import { SiteFooter, type SiteFooterProps } from './site-footer'

export type SiteLayoutData = {
  branding: { siteName: string }
  navigation: {
    links: SiteHeaderProps['links']
  }
  footer: {
    tagline: SiteFooterProps['tagline']
    description: SiteFooterProps['copyright']
  }
}

export type SiteLayoutProps = Omit<ComponentProps<'div'>, 'className'> &
  SiteHeaderAuthProps & {
    badge?: string
    badgeTone?: SiteHeaderProps['badgeTone']
    environmentLabel?: SiteHeaderProps['environmentLabel']
    currentHref?: string
    linkComponent?: SiteHeaderProps['linkComponent']
    account?: SiteHeaderProps['account']
    site: SiteLayoutData
    children: ReactNode
  }

export function SiteLayout(props: SiteLayoutProps) {
  const {
    site,
    currentHref,
    badge,
    badgeTone,
    environmentLabel,
    linkComponent,
    account,
    children,
    isLoggedIn,
    isLoadingAuth,
    initial,
    onSignOut,
    ...nativeProps
  } = props
  return (
    <div className="flex min-h-svh flex-col" {...nativeProps}>
      <SiteHeader
        links={site.navigation.links}
        currentHref={currentHref}
        badge={badge}
        badgeTone={badgeTone}
        environmentLabel={environmentLabel}
        siteName={site.branding.siteName}
        linkComponent={linkComponent}
        account={account}
        isLoggedIn={isLoggedIn}
        initial={initial}
        onSignOut={onSignOut}
        isLoadingAuth={isLoadingAuth}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        {children}
      </main>
      <SiteFooter tagline={site.footer.tagline} copyright={site.footer.description} />
    </div>
  )
}
