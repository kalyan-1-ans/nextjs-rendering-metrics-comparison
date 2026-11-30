'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { Preferences } from '@small-bites/db/types'
import { preferencesApi } from './api'
import { preferenceKeys } from './queries'

export function usePreferenceMutation(userId: string) {
  const queryClient = useQueryClient()
  const queryKey = preferenceKeys.byUser(userId)

  return useMutation({
    mutationFn: (preferences: Preferences) => preferencesApi.savePreferences(userId, preferences),
    onMutate: async (preferences) => {
      await queryClient.cancelQueries({ queryKey })
      const previousPreferences = queryClient.getQueryData<Preferences | null>(queryKey)
      queryClient.setQueryData(queryKey, preferences)
      return { previousPreferences }
    },
    onError: (_error, _preferences, context) => {
      queryClient.setQueryData(queryKey, context?.previousPreferences)
    },
    onSuccess: (preferences) => {
      queryClient.setQueryData(queryKey, preferences)
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey }),
  })
}
