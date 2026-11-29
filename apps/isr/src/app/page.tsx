'use cache'

import 'server-only'
import type { Metadata } from 'next'
import { cacheLife } from 'next/cache'
import { getHomeContent, getHomeRecipes, getSiteSettings } from '@small-bites/cms-data'
import { HeroBanner } from '@small-bites/ui/content/hero-banner'
import { PageContent } from '@small-bites/ui/layout/page-content'
import { PersonalizedRecipeContainer } from '@/components/personalized-recipe-container'
import { RecipeBrowser } from '@/components/recipe-browser'
import { RecipeSearchContainer } from '@/components/recipe-search-container'

export async function generateMetadata(): Promise<Metadata> {
  cacheLife('max')
  const [settings, home] = await Promise.all([getSiteSettings(), getHomeContent()])
  return {
    title: `${home.hero.heading} | ${settings.branding.siteName}`,
    description: home.hero.description.replace(/\s+/g, ' ').trim(),
  }
}

export default async function Home() {
  cacheLife('max')
  const [home, recipes, settings] = await Promise.all([
    getHomeContent(),
    getHomeRecipes(),
    getSiteSettings(),
  ])
  const serverRenderedAt = new Date().toISOString()

  return (
    <PageContent
      createdAt={home.createdAt ?? undefined}
      updatedAt={home.updatedAt ?? undefined}
      serverRenderedAt={serverRenderedAt}
      timestampLabels={settings.timestamps}
    >
      <HeroBanner {...home.hero} />
      <RecipeSearchContainer copy={home.search} />
      <PersonalizedRecipeContainer copy={home.recommendations} recipes={recipes} />
      <RecipeBrowser home={home} recipes={recipes} />
    </PageContent>
  )
}
