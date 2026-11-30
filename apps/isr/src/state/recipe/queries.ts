'use client'

import { useMemo } from 'react'
import { useAtomValue } from 'jotai'
import { useInfiniteQuery, useQuery, useSuspenseQuery } from '@tanstack/react-query'
import { recipeApi } from './api'
import { recipeKeys, recipeListOptions } from './options'
import { recipeFilterAtom } from '../recipe-filter'
import { userIdAtom } from '@/state/auth'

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

  const query = useInfiniteQuery(recipeListOptions(filters))

  const recipes = useMemo(() => query.data?.pages.flatMap(({ docs }) => docs) ?? [], [query.data])
  const totalDocs = query.data?.pages[0]?.totalDocs ?? 0

  return { ...query, recipes, totalDocs }
}

export function useQuickestRecipesQuery() {
  return useSuspenseQuery({
    queryKey: recipeKeys.quickest(),
    queryFn: ({ signal }) =>
      recipeApi.getRecipes({ mealType: 'all', sort: 'quickest', page: 1, limit: 5 }, signal),
  })
}

export function useRecipeRecommendationQuery() {
  const userId = useAtomValue(userIdAtom)

  return useSuspenseQuery({
    queryKey: recipeKeys.recommendation(userId ?? ''),
    queryFn: ({ signal }) => {
      if (!userId) {
        throw new Error('A user ID is required to fetch a recipe recommendation.')
      }
      return recipeApi.getRecommendation(userId, signal)
    },
    staleTime: 0,
    refetchOnMount: 'always',
  })
}
