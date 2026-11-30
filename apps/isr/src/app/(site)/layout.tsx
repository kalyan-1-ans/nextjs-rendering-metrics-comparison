'use cache'

import 'server-only'
import type { ReactNode } from 'react'
import { cacheLife } from 'next/cache'
import { getSiteSettings } from '@small-bites/cms-data'
import { AuthenticatedSiteLayout } from './_components/authenticated-site-layout'
import { Providers } from '../providers'

export default async function SiteLayoutGroup({ children }: { children: ReactNode }) {
  cacheLife('max')
  const settings = await getSiteSettings()

  return (
    <Providers>
      <AuthenticatedSiteLayout
        site={{
          branding: settings.branding,
          navigation: settings.navigation,
          footer: settings.footer,
        }}
        badge="ISR - App Router"
      >
        {children}
      </AuthenticatedSiteLayout>
    </Providers>
  )
}
