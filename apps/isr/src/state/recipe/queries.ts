'use client'

import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { recipeApi } from './api'
import type { RecipeListParams, RecipeQueryOptions } from './types'

export const recipeKeys = {
  all: ['recipes'] as const,
  search: (params: Required<RecipeQueryOptions>) => [...recipeKeys.all, 'search', params] as const,
  list: (params: Required<RecipeListParams>) => [...recipeKeys.all, 'list', params] as const,
}

export function useRecipeSearchQuery(q: string) {
  const params = {
    q: q.trim(),
    mealType: 'all',
    sort: 'newest',
    page: 1,
    limit: 5,
  } as const
  const query = useQuery({
    queryKey: recipeKeys.search(params),
    queryFn: ({ signal }) => recipeApi.getRecipes(params, signal),
    enabled: params.q.length >= 2,
  })
  const suggestions = useMemo(
    () =>
      (query.data?.docs ?? []).map((recipe) => ({
        title: recipe.title,
        href: `/recipes/${recipe.slug}`,
        metadata: `${recipe.mealType} · ${recipe.cookingMinutes} min`,
      })),
    [query.data],
  )

  return { ...query, suggestions }
}

export function useRecipesQuery({
  mealType = 'all',
  sort = 'newest',
  page = 1,
  limit = 5,
}: RecipeListParams = {}) {
  const params = { mealType, sort, page, limit }

  return useQuery({
    queryKey: recipeKeys.list(params),
    queryFn: ({ signal }) => recipeApi.getRecipes(params, signal),
  })
}
