import 'server-only'
import type { Metadata } from 'next'
import { Suspense } from 'react'
import { cacheLife } from 'next/cache'
import { HeroBanner } from '@small-bites/ui/content/hero-banner'
import { PageContent } from '@small-bites/ui/layout/page-content'
import { getHomeContent, getRecipes, getSiteSettings } from '@small-bites/cms-data'
import type { SearchParams } from '@/lib/recipe-filters'
import {
  PersonalizedRecipeContainer,
  PreferencesLoading,
} from '@/app/_components/personalized-recipe-container'
import { RecipeBrowser, RecipeBrowserLoading } from '@/app/_components/recipe-browser'
import { QuickestRecipes } from '@/app/_components/quickest-recipes'
import { RecipeSearchContainer } from '@/app/_components/recipe-search-container'

export async function generateMetadata(): Promise<Metadata> {
  'use cache'
  cacheLife('max')
  const [settings, home] = await Promise.all([getSiteSettings(), getHomeContent()])
  return {
    title: `${home.hero.heading} | ${settings.branding.siteName}`,
    description: home.hero.description.replace(/\s+/g, ' ').trim(),
  }
}

async function getHomePageContent() {
  'use cache'
  cacheLife('max')
  const [homeCopy, settingsCopy, initialRecipes] = await Promise.all([
    getHomeContent(),
    getSiteSettings(),
    getRecipes({ mealType: 'all', sort: 'newest', page: 1, limit: 5 }),
  ])
  return { homeCopy, settingsCopy, initialRecipes, serverRenderedAt: new Date().toISOString() }
}

export default async function Home({ searchParams }: { searchParams: Promise<SearchParams> }) {
  // Cache the public content in this page file. Runtime children stay outside
  // that cache so search params, sessions, and preferences can stream safely.
  const { homeCopy, settingsCopy, initialRecipes, serverRenderedAt } = await getHomePageContent()

  return (
    <PageContent
      createdAt={homeCopy.createdAt ?? undefined}
      updatedAt={homeCopy.updatedAt ?? undefined}
      serverRenderedAt={serverRenderedAt}
      timestampLabels={settingsCopy.timestamps}
    >
      <HeroBanner {...homeCopy.hero} />
      <Suspense>
        <RecipeSearchContainer copy={homeCopy.search} searchParams={searchParams} />
      </Suspense>
      <Suspense fallback={<PreferencesLoading heading={homeCopy.recommendations.heading} />}>
        <PersonalizedRecipeContainer copy={homeCopy.recommendations} />
      </Suspense>
      <QuickestRecipes heading={homeCopy.sorting.quickestLabel} copy={homeCopy.recipeListing} />
      <Suspense fallback={<RecipeBrowserLoading />}>
        <RecipeBrowser
          copy={homeCopy}
          searchParams={searchParams}
          initialRecipes={initialRecipes}
        />
      </Suspense>
    </PageContent>
  )
}
