'use cache'

import 'server-only'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { cacheLife } from 'next/cache'
import { getLatestRecipeSlugs, getRecipeContent } from '@small-bites/cms-data'
import { RecipeDetail } from '@/components/recipe-detail'
import { SiteLayout } from '@small-bites/ui/layout/site-layout'

type RecipeRouteProps = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return getLatestRecipeSlugs()
}

export async function generateMetadata({ params }: RecipeRouteProps): Promise<Metadata> {
  cacheLife('max')
  const { slug } = await params
  const { settings, recipe } = await getRecipeContent(slug)
  if (!recipe) {
    notFound()
  }

  return {
    title: `${recipe.title} | ${settings.branding.siteName}`,
    description: recipe.summary,
  }
}

export default async function RecipePage({ params }: RecipeRouteProps) {
  cacheLife('max')
  const { slug } = await params
  const { settings, recipePage, recipe, recommendation } = await getRecipeContent(slug)
  if (!recipe) {
    notFound()
  }
  const serverRenderedAt = new Date().toISOString()

  return (
    <SiteLayout site={settings} linkComponent={Link} currentHref="/">
      <RecipeDetail
        recipe={recipe}
        recommendation={recommendation}
        copy={recipePage}
        timestampLabels={settings.timestamps}
        serverRenderedAt={serverRenderedAt}
      />
    </SiteLayout>
  )
}
