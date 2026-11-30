import 'server-only'
import type { Metadata } from 'next'
import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import { cacheLife } from 'next/cache'
import { getLatestRecipeSlugs, getRecipeContent, getSiteSettings } from '@small-bites/cms-data'
import { RecipeDetail } from './_components/recipe-detail'
import { PageLoading } from '@/app/_components/page-loading'

type RecipeRouteProps = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return getLatestRecipeSlugs()
}

export async function generateMetadata({ params }: RecipeRouteProps): Promise<Metadata> {
  'use cache'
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

async function getRecipePageContent(slug: string) {
  'use cache'
  cacheLife('max')
  const [settings, { recipePage, recipe }] = await Promise.all([
    getSiteSettings(),
    getRecipeContent(slug),
  ])
  if (!recipe) {
    notFound()
  }
  return { settings, recipePage, recipe, serverRenderedAt: new Date().toISOString() }
}

export default function RecipePage({ params }: RecipeRouteProps) {
  return (
    <Suspense fallback={<PageLoading />}>
      <RecipePageContent params={params} />
    </Suspense>
  )
}

async function RecipePageContent({ params }: RecipeRouteProps) {
  const { slug } = await params
  const { settings, recipePage, recipe, serverRenderedAt } = await getRecipePageContent(slug)

  return (
    <RecipeDetail
      recipe={recipe}
      copy={recipePage}
      timestampLabels={settings.timestamps}
      serverRenderedAt={serverRenderedAt}
    />
  )
}
