import { createCMSClient } from './client'
import type { HomeRecipe } from './home'

export type RecipeSort = 'newest' | 'oldest' | 'quickest' | 'title'

export type RecipeQueryOptions = {
  q?: string
  mealType?: 'all' | HomeRecipe['mealType']
  sort?: RecipeSort
  page?: number
  limit?: number
}

const recipeSortFields = {
  newest: ['-publishedAt', 'id'],
  oldest: ['publishedAt', 'id'],
  quickest: ['cookingMinutes', 'id'],
  title: ['title', 'id'],
} satisfies Record<RecipeSort, string[]>

export async function getRecipes({
  q,
  mealType = 'all',
  sort = 'newest',
  page = 1,
  limit = 5,
}: RecipeQueryOptions = {}) {
  const cms = createCMSClient()
  // PostgreSQL contains uses LIKE patterns; treat search text as a literal substring.
  const query = q?.trim().replace(/[\\%_]/g, '\\$&')

  return cms.find({
    collection: 'recipes',
    depth: 0,
    draft: false,
    pagination: true,
    page,
    limit,
    sort: recipeSortFields[sort],
    where: {
      _status: { equals: 'published' },
      ...(mealType !== 'all' ? { mealType: { equals: mealType } } : {}),
      ...(query ? { or: [{ title: { contains: query } }, { summary: { contains: query } }] } : {}),
    },
    select: {
      id: true,
      title: true,
      slug: true,
      summary: true,
      recommendationSummary: true,
      mealType: true,
      dietaryTags: true,
      cookingMinutes: true,
      publishedAt: true,
    } satisfies Record<keyof HomeRecipe, true>,
  })
}

export type RecipeQueryResult = Awaited<ReturnType<typeof getRecipes>>
