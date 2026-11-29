'use cache'

import 'server-only'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { cacheLife } from 'next/cache'
import { getLatestRecipeSlugs, getRecipeContent, getSiteSettings } from '@small-bites/cms-data'
import { RecipeDetail } from './_components/recipe-detail'

type RecipeRouteProps = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return getLatestRecipeSlugs()
}

export async function generateMetadata({ params }: RecipeRouteProps): Promise<Metadata> {
  cacheLife('max')
  const { slug } = await params
  const [settings, { recipe }] = await Promise.all([getSiteSettings(), getRecipeContent(slug)])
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
  const [settings, { recipePage, recipe, recommendation }] = await Promise.all([
    getSiteSettings(),
    getRecipeContent(slug),
  ])
  if (!recipe) {
    notFound()
  }
  const serverRenderedAt = new Date().toISOString()

  return (
    <RecipeDetail
      recipe={recipe}
      recommendation={recommendation}
      copy={recipePage}
      timestampLabels={settings.timestamps}
      serverRenderedAt={serverRenderedAt}
    />
  )
}
