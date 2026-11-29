import type { RecipeQueryOptions, RecipeQueryResult } from './types'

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

export const recipeApi = { getRecipes }
