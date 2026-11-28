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
  const renderedAt = new Date().toISOString()

  return (
    <SiteLayout
      siteName={settings.branding.siteName}
      links={settings.navigation.links}
      navigationLabel={settings.navigation.label}
      linkComponent={Link}
      currentHref="/contact"
      tagline={settings.footer.tagline}
      copyright={settings.footer.description}
    >
      <PageContent
        createdAt={contact.createdAt ?? undefined}
        updatedAt={contact.updatedAt ?? undefined}
        renderedAt={renderedAt}
        timestampLabels={{
          created: settings.timestamps.createdLabel,
          updated: settings.timestamps.updatedLabel,
          rendered: settings.timestamps.renderedLabel,
        }}
      >
        <PageIntroduction {...contact.introduction} />
        <ContactForm copy={contact.form} privacyCopy={contact.privacyCopy} />
      </PageContent>
    </SiteLayout>
  )
}
