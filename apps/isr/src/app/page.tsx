'use cache'

import 'server-only'
import type { Metadata } from 'next'
import { cacheLife } from 'next/cache'
import { getHomeContent, getHomeRecipes, getSiteSettings } from '@small-bites/cms-data'
import { HeroBanner } from '@small-bites/ui/content/hero-banner'
import { PageContent } from '@small-bites/ui/layout/page-content'
import { PersonalizedRecipeContainer } from '@/app/_components/personalized-recipe-container'
import { RecipeBrowser } from '@/app/_components/recipe-browser'
import { RecipeSearchContainer } from '@/app/_components/recipe-search-container'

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
  const [homeCopy, recipes, settingsCopy] = await Promise.all([
    getHomeContent(),
    getHomeRecipes(),
    getSiteSettings(),
  ])
  const serverRenderedAt = new Date().toISOString()

  return (
    <PageContent
      createdAt={homeCopy.createdAt ?? undefined}
      updatedAt={homeCopy.updatedAt ?? undefined}
      serverRenderedAt={serverRenderedAt}
      timestampLabels={settingsCopy.timestamps}
    >
      <HeroBanner {...homeCopy.hero} />
      <RecipeSearchContainer copy={homeCopy.search} />
      <PersonalizedRecipeContainer copy={homeCopy.recommendations} recipes={recipes} />
      <RecipeBrowser copy={homeCopy} />
    </PageContent>
  )
}
