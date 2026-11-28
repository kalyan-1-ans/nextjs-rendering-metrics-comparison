'use cache'

import 'server-only'
import type { Metadata } from 'next'
import Link from 'next/link'
import { cacheLife } from 'next/cache'
import { getContactContent } from '@small-bites/cms-data'
import { TextLink } from '@small-bites/ui/navigation/text-link'
import { PageIntroduction } from '@small-bites/ui/content/page-introduction'
import { PageContent } from '@small-bites/ui/layout/page-content'
import { SiteLayout } from '@small-bites/ui/layout/site-layout'

export async function generateMetadata(): Promise<Metadata> {
  cacheLife('max')
  const { settings, contact } = await getContactContent()
  return {
    title: `${contact.confirmation.introduction.heading} | ${settings.branding.siteName}`,
    description: contact.confirmation.introduction.description.replace(/\s+/g, ' ').trim(),
    robots: { index: false, follow: false },
  }
}

export default async function ContactConfirmation() {
  cacheLife('max')
  const { settings, contact } = await getContactContent()
  const serverRenderedAt = new Date().toISOString()

  return (
    <SiteLayout site={settings} linkComponent={Link}>
      <PageContent
        createdAt={contact.createdAt ?? undefined}
        updatedAt={contact.updatedAt ?? undefined}
        serverRenderedAt={serverRenderedAt}
        timestampLabels={settings.timestamps}
      >
        <PageIntroduction {...contact.confirmation.introduction} />
        <TextLink href="/" linkComponent={Link}>
          {contact.confirmation.backLinkLabel}
        </TextLink>
      </PageContent>
    </SiteLayout>
  )
}
