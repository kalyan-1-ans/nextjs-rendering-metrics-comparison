'use cache'

import 'server-only'
import type { Metadata } from 'next'
import Link from 'next/link'
import { cacheLife } from 'next/cache'
import { getAboutContent } from '@small-bites/cms-data'
import { TextLink } from '@small-bites/ui/navigation/text-link'
import { PageIntroduction } from '@small-bites/ui/content/page-introduction'
import { TextSection } from '@small-bites/ui/content/text-section'
import { PageContent } from '@small-bites/ui/layout/page-content'
import { SiteLayout } from '@small-bites/ui/layout/site-layout'

export async function generateMetadata(): Promise<Metadata> {
  cacheLife('max')
  const { settings, about } = await getAboutContent()
  return {
    title: `About | ${settings.branding.siteName}`,
    description: about.introduction.description.replace(/\s+/g, ' ').trim(),
  }
}

export default async function About() {
  cacheLife('max')
  const { settings, about } = await getAboutContent()
  const renderedAt = new Date().toISOString()

  return (
    <SiteLayout
      siteName={settings.branding.siteName}
      links={settings.navigation.links}
      navigationLabel={settings.navigation.label}
      linkComponent={Link}
      currentHref="/about"
      tagline={settings.footer.tagline}
      copyright={settings.footer.description}
    >
      <PageContent
        createdAt={about.createdAt ?? undefined}
        updatedAt={about.updatedAt ?? undefined}
        renderedAt={renderedAt}
        timestampLabels={{
          created: settings.timestamps.createdLabel,
          updated: settings.timestamps.updatedLabel,
          rendered: settings.timestamps.renderedLabel,
        }}
      >
        <PageIntroduction {...about.introduction} />
        {about.sections.map((section) => (
          <TextSection key={section.id} heading={section.heading} body={section.body} />
        ))}
        <TextLink href="/" linkComponent={Link}>
          {about.backLinkLabel}
        </TextLink>
      </PageContent>
    </SiteLayout>
  )
}
