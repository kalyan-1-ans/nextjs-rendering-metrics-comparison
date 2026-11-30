import type { Preferences } from '@small-bites/db/types'

async function requestPreferences(userId: string, signal?: AbortSignal) {
  const response = await fetch('/api/preferences', {
    headers: { 'x-user-id': userId },
    signal,
  })
  if (!response.ok) {
    throw new Error('Unable to fetch recipe preferences.')
  }

  const result: { preferences: Preferences | null } = await response.json()
  return result.preferences
}

async function savePreferences(userId: string, preferences: Preferences) {
  const response = await fetch('/api/preferences', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'x-user-id': userId,
    },
    body: JSON.stringify(preferences),
  })
  if (!response.ok) {
    throw new Error('Unable to save recipe preferences.')
  }

  const result: { preferences: Preferences } = await response.json()
  return result.preferences
}

export const preferencesApi = { requestPreferences, savePreferences }
