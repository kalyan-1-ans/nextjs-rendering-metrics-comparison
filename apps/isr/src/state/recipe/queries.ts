'use client'

import { useMemo } from 'react'
import { useAtomValue } from 'jotai'
import { useInfiniteQuery, useQuery } from '@tanstack/react-query'
import { recipeApi } from './api'
import { recipeFilterAtom, type RecipeFilterState } from '../recipe-filter'
import type { RecipeQueryOptions } from './types'

const recipePageSize = 5

export const recipeKeys = {
  all: ['recipes'] as const,
  search: (params: Required<RecipeQueryOptions>) => [...recipeKeys.all, 'search', params] as const,
  list: (filters: RecipeFilterState) => [...recipeKeys.all, 'list', filters] as const,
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

export function useRecipesQuery() {
  const filters = useAtomValue(recipeFilterAtom)

  const query = useInfiniteQuery({
    queryKey: recipeKeys.list(filters),
    initialPageParam: 1,
    queryFn: ({ pageParam, signal }) =>
      recipeApi.getRecipes({ ...filters, page: pageParam, limit: recipePageSize }, signal),
    getNextPageParam: (lastPage) => lastPage.nextPage ?? undefined,
  })

  const recipes = useMemo(() => query.data?.pages.flatMap(({ docs }) => docs) ?? [], [query.data])
  const totalDocs = query.data?.pages[0]?.totalDocs ?? 0

  return { ...query, recipes, totalDocs }
}
