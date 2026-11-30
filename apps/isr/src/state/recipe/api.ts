import type { RecipeQueryOptions, RecipeQueryResult } from './types'
import type { HomeRecipe } from '@small-bites/cms-data'

async function getRecipes(
  params: RecipeQueryOptions,
  signal: AbortSignal,
): Promise<RecipeQueryResult> {
  const searchParams = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) {
      searchParams.set(key, String(value))
    }
  }

  const response = await fetch(`/api/recipes?${searchParams}`, { signal })
  if (!response.ok) {
    throw new Error('Unable to fetch recipes.')
  }

  return response.json()
}

async function getRecommendation(userId: string, signal: AbortSignal): Promise<HomeRecipe | null> {
  const searchParams = new URLSearchParams({ userId })
  const response = await fetch(`/api/recipes/recommendation?${searchParams}`, { signal })
  if (!response.ok) {
    throw new Error('Unable to fetch a recipe recommendation.')
  }

  const result: { recipe: HomeRecipe | null } = await response.json()
  return result.recipe
}

export const recipeApi = { getRecipes, getRecommendation }
