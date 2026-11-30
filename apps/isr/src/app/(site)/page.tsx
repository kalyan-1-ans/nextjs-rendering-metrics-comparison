'use cache'

import 'server-only'
import type { Metadata } from 'next'
import { cacheLife } from 'next/cache'
import { dehydrate, HydrationBoundary } from '@tanstack/react-query'
import { getHomeContent, getRecipes, getSiteSettings } from '@small-bites/cms-data'
import { HeroBanner } from '@small-bites/ui/content/hero-banner'
import { PageContent } from '@small-bites/ui/layout/page-content'
import { PersonalizedRecipeContainer } from '@/app/_components/personalized-recipe-container'
import { RecipeBrowser } from '@/app/_components/recipe-browser'
import { RecipeSearchContainer } from '@/app/_components/recipe-search-container'
import { QuickestRecipes } from '@/app/_components/quickest-recipes'
import { createQueryClient } from '@/state/query-client'
import { defaultRecipeFilters } from '@/state/recipe-filter'
import { recipeListOptions } from '@/state/recipe/options'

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
  const queryClient = createQueryClient()
  const [homeCopy, settingsCopy] = await Promise.all([
    getHomeContent(),
    getSiteSettings(),
    queryClient.infiniteQuery(recipeListOptions(defaultRecipeFilters, getRecipes)),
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
      <PersonalizedRecipeContainer copy={homeCopy.recommendations} />
      <QuickestRecipes heading={homeCopy.sorting.quickestLabel} copy={homeCopy.recipeListing} />
      <HydrationBoundary state={dehydrate(queryClient)}>
        <RecipeBrowser copy={homeCopy} />
      </HydrationBoundary>
    </PageContent>
  )
}
