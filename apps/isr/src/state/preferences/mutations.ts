'use client'

import { useMutation, useMutationState, useQueryClient } from '@tanstack/react-query'
import type { DietStyle, FreeFrom, Preferences } from '@small-bites/db/types'
import { preferencesApi } from './api'
import { defaultPreferences } from './defaults'
import { preferenceKeys } from './queries'
import { recipeKeys } from '@/state/recipe/options'

type PreferenceChange = { dietStyle: DietStyle } | { freeFrom: FreeFrom; pressed: boolean }

function applyPreferenceChange(preferences: Preferences, change: PreferenceChange): Preferences {
  if ('dietStyle' in change) {
    return { ...preferences, dietStyle: change.dietStyle }
  }

  if (preferences.freeFrom.includes(change.freeFrom) === change.pressed) {
    return preferences
  }

  return {
    ...preferences,
    freeFrom: change.pressed
      ? [...preferences.freeFrom, change.freeFrom]
      : preferences.freeFrom.filter((option) => option !== change.freeFrom),
  }
}

export function usePreferenceMutation(userId: string, savedPreferences: Preferences | null) {
  const queryClient = useQueryClient()
  const queryKey = preferenceKeys.byUser(userId)
  const preferenceQuery = { queryKey, exact: true }
  const mutationKey = [...queryKey, 'save']
  const preferenceMutations = { mutationKey, exact: true }

  const { mutate: savePreferences } = useMutation({
    mutationKey,
    scope: { id: `recipe-preferences:${userId}` },
    mutationFn: (change: PreferenceChange) => {
      const confirmed = queryClient.getQueryData<Preferences | null>(queryKey) ?? defaultPreferences
      return preferencesApi.savePreferences(userId, applyPreferenceChange(confirmed, change))
    },
    onMutate: () => queryClient.cancelQueries(preferenceQuery),
    onSuccess: async (preferences) => {
      await queryClient.cancelQueries(preferenceQuery)
      queryClient.setQueryData(queryKey, preferences)
    },
    onSettled: () => {
      // The settling mutation still counts as pending here.
      if (queryClient.isMutating(preferenceMutations) === 1) {
        void queryClient.invalidateQueries(preferenceQuery)
        void queryClient.invalidateQueries({ queryKey: recipeKeys.recommendation(userId) })
      }
    },
  })

  const pendingChanges = useMutationState({
    filters: { ...preferenceMutations, status: 'pending' },
    select: (mutation) => mutation.state.variables as PreferenceChange,
  })
  const preferences = pendingChanges.reduce(
    applyPreferenceChange,
    savedPreferences ?? defaultPreferences,
  )

  return { preferences, savePreferences }
}
