'use client'

import { useSuspenseQuery } from '@tanstack/react-query'
import { useAtomValue } from 'jotai'
import { preferencesApi } from './api'
import { userIdAtom } from '@/state/auth'

export const preferenceKeys = {
  all: ['preferences'] as const,
  byUser: (userId: string) => [...preferenceKeys.all, userId] as const,
}

export function usePreferencesQuery() {
  const userId = useAtomValue(userIdAtom)

  return useSuspenseQuery({
    queryKey: preferenceKeys.byUser(userId ?? ''),
    queryFn: ({ signal }) => {
      if (!userId) {
        throw new Error('A user ID is required to fetch preferences.')
      }
      return preferencesApi.requestPreferences(userId, signal)
    },
    staleTime: 0,
    refetchOnMount: 'always',
  })
}
