'use cache'

import 'server-only'
import type { Metadata } from 'next'
import { cacheLife } from 'next/cache'
import { getSignupContent, getSiteSettings } from '@small-bites/cms-data'
import { CenteredPageContent } from '@small-bites/ui/layout/centered-page-content'
import { SignupForm } from './_components/signup-form'

export async function generateMetadata(): Promise<Metadata> {
  cacheLife('max')
  const [settings, signup] = await Promise.all([getSiteSettings(), getSignupContent()])

  return {
    title: `${signup.metadata.title} | ${settings.branding.siteName}`,
    description: signup.metadata.description,
  }
}

export default async function Signup() {
  cacheLife('max')
  const [settings, signup] = await Promise.all([getSiteSettings(), getSignupContent()])

  return (
    <CenteredPageContent
      as="main"
      createdAt={signup.createdAt ?? undefined}
      updatedAt={signup.updatedAt ?? undefined}
      serverRenderedAt={new Date().toISOString()}
      timestampLabels={settings.timestamps}
    >
      <SignupForm
        copy={signup.form}
        navigation={signup.navigation}
        siteName={settings.branding.siteName}
      />
    </CenteredPageContent>
  )
}
