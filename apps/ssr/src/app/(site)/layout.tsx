import 'server-only'
import { Suspense, type ReactNode } from 'react'
import { cacheLife } from 'next/cache'
import { SiteLayout } from '@small-bites/ui/layout/site-layout'
import { SiteHeaderAccount } from '@small-bites/ui/layout/site-header-account'
import { getSiteSettings } from '@small-bites/cms-data'
import { ActiveLink } from '@/components/active-link'
import { SiteAccount } from './_components/site-account'

export default function SiteLayoutGroup({ children }: { children: ReactNode }) {
  return (
    <CachedSiteLayout
      account={
        <Suspense fallback={<SiteHeaderAccount isLoadingAuth />}>
          <SiteAccount />
        </Suspense>
      }
    >
      {children}
    </CachedSiteLayout>
  )
}

async function CachedSiteLayout({
  children,
  account,
}: {
  children: ReactNode
  account: ReactNode
}) {
  'use cache'
  cacheLife('max')
  const settings = await getSiteSettings()

  return (
    <SiteLayout
      site={{
        branding: settings.branding,
        navigation: settings.navigation,
        footer: settings.footer,
      }}
      badge="ISR + Streaming"
      badgeTone="highlight"
      environmentLabel={process.env.NODE_ENV === 'production' ? 'Production' : undefined}
      linkComponent={ActiveLink}
      account={account}
    >
      {children}
    </SiteLayout>
  )
}
