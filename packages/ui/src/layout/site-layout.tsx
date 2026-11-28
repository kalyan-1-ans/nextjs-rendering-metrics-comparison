import type { ComponentProps, ReactNode } from 'react'
import { cn } from '#lib/utils'
import { SiteLogo } from '../brand/site-logo'
import { SiteHeader, type SiteHeaderProps } from './site-header'
import { SiteFooter, type SiteFooterProps } from './site-footer'

export type SiteLayoutProps = ComponentProps<'div'> &
  Pick<
    SiteHeaderProps,
    'links' | 'currentHref' | 'navigationLabel' | 'linkComponent' | 'mainContentId'
  > &
  Pick<SiteFooterProps, 'tagline' | 'copyright'> & {
    siteName: string
    children: ReactNode
  }

export function SiteLayout({
  siteName,
  links,
  currentHref,
  navigationLabel,
  linkComponent,
  tagline,
  copyright,
  children,
  mainContentId = 'main-content',
  className,
  ...props
}: SiteLayoutProps) {
  return (
    <div className={cn('flex min-h-svh flex-col', className)} {...props}>
      <SiteHeader
        links={links}
        currentHref={currentHref}
        navigationLabel={navigationLabel}
        linkComponent={linkComponent}
        mainContentId={mainContentId}
        brand={<SiteLogo>{siteName}</SiteLogo>}
      />
      <main id={mainContentId} tabIndex={-1} className="flex-1">
        {children}
      </main>
      <SiteFooter tagline={tagline} copyright={copyright} />
    </div>
  )
}
