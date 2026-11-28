'use cache'

import 'server-only'
import type { Metadata } from 'next'
import Link from 'next/link'
import { cacheLife } from 'next/cache'
import { getContactContent } from '@small-bites/cms-data'
import { PageIntroduction } from '@small-bites/ui/content/page-introduction'
import { PageContent } from '@small-bites/ui/layout/page-content'
import { SiteLayout } from '@small-bites/ui/layout/site-layout'
import { ContactForm } from '../../components/contact-form'

export async function generateMetadata(): Promise<Metadata> {
  cacheLife('max')
  const { settings, contact } = await getContactContent()
  return {
    title: `Contact us | ${settings.branding.siteName}`,
    description: contact.introduction.description.replace(/\s+/g, ' ').trim(),
  }
}

export default async function Contact() {
  cacheLife('max')
  const { settings, contact } = await getContactContent()
  const serverRenderedAt = new Date().toISOString()

  return (
    <SiteLayout site={settings} linkComponent={Link} currentHref="/contact">
      <PageContent
        createdAt={contact.createdAt ?? undefined}
        updatedAt={contact.updatedAt ?? undefined}
        serverRenderedAt={serverRenderedAt}
        timestampLabels={settings.timestamps}
      >
        <PageIntroduction {...contact.introduction} />
        <ContactForm copy={contact.form} privacyCopy={contact.privacyCopy} />
      </PageContent>
    </SiteLayout>
  )
}
