'use cache'

import 'server-only'
import type { Metadata } from 'next'
import Link from 'next/link'
import { cacheLife } from 'next/cache'
import { getAboutContent } from '@small-bites/cms-data'
import { TextLink } from '@small-bites/ui/navigation/text-link'
import { PageIntroduction } from '@small-bites/ui/content/page-introduction'
import { ContentSection } from '@small-bites/ui/content/content-section'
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
  const serverRenderedAt = new Date().toISOString()

  return (
    <SiteLayout site={settings} linkComponent={Link} currentHref="/about">
      <PageContent
        createdAt={about.createdAt ?? undefined}
        updatedAt={about.updatedAt ?? undefined}
        serverRenderedAt={serverRenderedAt}
        timestampLabels={settings.timestamps}
      >
        <PageIntroduction {...about.introduction} />
        {about.sections.map((section) => (
          <ContentSection key={section.id} section={section} />
        ))}
        <TextLink href="/" linkComponent={Link}>
          {about.backLinkLabel}
        </TextLink>
      </PageContent>
    </SiteLayout>
  )
}
