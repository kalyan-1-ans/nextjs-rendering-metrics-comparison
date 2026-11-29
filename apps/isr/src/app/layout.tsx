'use cache'

import 'server-only'
import type { ReactNode } from 'react'
import { cacheLife } from 'next/cache'
import { getSiteSettings } from '@small-bites/cms-data'
import { SiteLayout } from '@small-bites/ui/layout/site-layout'
import { ActiveLink } from '@/components/active-link'
import { Providers } from './providers'
import './globals.css'

export default async function RootLayout({ children }: { children: ReactNode }) {
  cacheLife('max')
  const settings = await getSiteSettings()

  return (
    <html lang="en">
      <body>
        <SiteLayout site={settings} linkComponent={ActiveLink} badge="Incremental Static Rendering">
          <Providers>{children}</Providers>
        </SiteLayout>
      </body>
    </html>
  )
}
