import type { DietStyle, FreeFrom, Preferences } from '@small-bites/db/types'

export type PreferenceChange = { dietStyle: DietStyle } | { freeFrom: FreeFrom; pressed: boolean }

export const defaultPreferences: Preferences = { dietStyle: 'any', freeFrom: [] }

export function applyPreferenceChange(
  preferences: Preferences,
  change: PreferenceChange,
): Preferences {
  if ('dietStyle' in change) {
    return { ...preferences, dietStyle: change.dietStyle }
  }

  return {
    ...preferences,
    freeFrom: change.pressed
      ? [...new Set([...preferences.freeFrom, change.freeFrom])]
      : preferences.freeFrom.filter((option) => option !== change.freeFrom),
  }
}
