'use cache'

import 'server-only'
import type { ReactNode } from 'react'
import { cacheLife } from 'next/cache'
import { getSiteSettings } from '@small-bites/cms-data'
import { SiteLayout } from '@small-bites/ui/layout/site-layout'
import { ActiveLink } from '@/components/active-link'
import { SiteAccount } from './_components/site-account'
import { Providers } from '../providers'

export default async function SiteLayoutGroup({ children }: { children: ReactNode }) {
  cacheLife('max')
  const settings = await getSiteSettings()

  return (
    <Providers>
      <SiteLayout
        site={{
          branding: settings.branding,
          navigation: settings.navigation,
          footer: settings.footer,
        }}
        badge="ISR + CSR"
        badgeTone="info"
        environmentLabel={process.env.NODE_ENV === 'production' ? 'Production' : undefined}
        linkComponent={ActiveLink}
        account={<SiteAccount />}
      >
        {children}
      </SiteLayout>
    </Providers>
  )
}
