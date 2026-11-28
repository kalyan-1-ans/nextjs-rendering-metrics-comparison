'use cache'

import 'server-only'
import type { Metadata } from 'next'
import Link from 'next/link'
import { cacheLife } from 'next/cache'
import { getHomeContent, getHomeRecipes } from '@small-bites/cms-data'
import { HeroBanner } from '@small-bites/ui/content/hero-banner'
import { SiteLayout } from '@small-bites/ui/layout/site-layout'
import { RecipeExperience } from '@/components/recipe-experience'

export async function generateMetadata(): Promise<Metadata> {
  cacheLife('max')
  const { settings, home } = await getHomeContent()
  return {
    title: `${home.hero.heading} | ${settings.branding.siteName}`,
    description: home.hero.description.replace(/\s+/g, ' ').trim(),
  }
}

export default async function Home() {
  cacheLife('max')
  const [{ settings, home }, recipes] = await Promise.all([getHomeContent(), getHomeRecipes()])
  return (
    <SiteLayout
      siteName={settings.branding.siteName}
      links={settings.navigation.links}
      navigationLabel={settings.navigation.label}
      linkComponent={Link}
      currentHref="/"
      tagline={settings.footer.tagline}
      copyright={settings.footer.description}
    >
      <HeroBanner {...home.hero} />
      <RecipeExperience home={home} recipes={recipes} />
    </SiteLayout>
  )
}
