'use client'

import { useSuspenseQuery } from '@tanstack/react-query'
import { preferencesApi } from './api'

export const preferenceKeys = {
  all: ['preferences'] as const,
  byUser: (userId: string) => [...preferenceKeys.all, userId] as const,
}

export function usePreferencesQuery(userId: string) {
  return useSuspenseQuery({
    queryKey: preferenceKeys.byUser(userId),
    queryFn: ({ signal }) => preferencesApi.requestPreferences(userId, signal),
    staleTime: 0,
    refetchOnMount: 'always',
  })
}
