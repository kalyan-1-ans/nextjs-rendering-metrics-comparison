import { infiniteQueryOptions } from '@tanstack/react-query'
import { recipeApi } from './api'
import type { RecipeQueryOptions } from './types'
import type { RecipeFilterState } from '../recipe-filter'

const recipePageSize = 5

export const recipeKeys = {
  all: ['recipes'] as const,
  search: (params: Required<RecipeQueryOptions>) => [...recipeKeys.all, 'search', params] as const,
  list: (filters: RecipeFilterState) => [...recipeKeys.all, 'list', filters] as const,
  quickest: () => [...recipeKeys.all, 'quickest'] as const,
  recommendation: (userId: string) => [...recipeKeys.all, 'recommendation', userId] as const,
}

export function recipeListOptions(filters: RecipeFilterState, fetchRecipes = recipeApi.getRecipes) {
  return infiniteQueryOptions({
    queryKey: recipeKeys.list(filters),
    initialPageParam: 1,
    queryFn: ({ pageParam, signal }) =>
      fetchRecipes({ ...filters, page: pageParam, limit: recipePageSize }, signal),
    getNextPageParam: (lastPage) => lastPage.nextPage ?? undefined,
  })
}
