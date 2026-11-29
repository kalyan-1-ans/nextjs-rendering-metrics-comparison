'use cache'

import 'server-only'
import type { Metadata } from 'next'
import { cacheLife } from 'next/cache'
import { getLoginContent, getSiteSettings } from '@small-bites/cms-data'
import { CenteredPageContent } from '@small-bites/ui/layout/centered-page-content'
import { LoginForm } from './_components/login-form'

export async function generateMetadata(): Promise<Metadata> {
  cacheLife('max')
  const [settings, login] = await Promise.all([getSiteSettings(), getLoginContent()])

  return {
    title: `${login.metadata.title} | ${settings.branding.siteName}`,
    description: login.metadata.description,
  }
}

export default async function Login() {
  cacheLife('max')
  const [settings, login] = await Promise.all([getSiteSettings(), getLoginContent()])

  return (
    <CenteredPageContent
      as="main"
      createdAt={login.createdAt ?? undefined}
      updatedAt={login.updatedAt ?? undefined}
      serverRenderedAt={new Date().toISOString()}
      timestampLabels={settings.timestamps}
    >
      <LoginForm
        copy={login.form}
        navigation={login.navigation}
        siteName={settings.branding.siteName}
      />
    </CenteredPageContent>
  )
}
