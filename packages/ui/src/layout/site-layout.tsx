import type { ComponentProps, ReactNode } from 'react'
import { SiteLogo } from '../brand/site-logo'
import { SiteHeader, type SiteHeaderProps } from './site-header'
import { SiteFooter, type SiteFooterProps } from './site-footer'

export type SiteLayoutData = {
  branding: { siteName: string }
  navigation: {
    links: SiteHeaderProps['links']
    label?: SiteHeaderProps['navigationLabel']
  }
  footer: {
    tagline: SiteFooterProps['tagline']
    description: SiteFooterProps['copyright']
  }
}

export type SiteLayoutProps = Omit<ComponentProps<'div'>, 'className'> &
  Pick<SiteHeaderProps, 'badge' | 'currentHref' | 'linkComponent' | 'mainContentId'> & {
    site: SiteLayoutData
    children: ReactNode
  }

export function SiteLayout({
  site,
  currentHref,
  badge,
  linkComponent,
  children,
  mainContentId = 'main-content',
  ...props
}: SiteLayoutProps) {
  return (
    <div className="flex min-h-svh flex-col" {...props}>
      <SiteHeader
        links={site.navigation.links}
        currentHref={currentHref}
        badge={badge}
        navigationLabel={site.navigation.label}
        linkComponent={linkComponent}
        mainContentId={mainContentId}
        brand={<SiteLogo>{site.branding.siteName}</SiteLogo>}
      />
      <main id={mainContentId} tabIndex={-1} className="flex-1">
        {children}
      </main>
      <SiteFooter tagline={site.footer.tagline} copyright={site.footer.description} />
    </div>
  )
}
