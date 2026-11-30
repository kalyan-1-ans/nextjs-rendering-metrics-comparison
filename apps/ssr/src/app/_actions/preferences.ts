'use server'

import { refresh } from 'next/cache'
import { z } from 'zod'
import { preferenceService } from '@small-bites/db'
import { getPreferenceOwner } from '@/lib/preference-owner'
import { applyPreferenceChange, defaultPreferences } from '@/lib/preferences'

const changeSchema = z.union([
  z.object({ dietStyle: z.enum(['any', 'vegetarian', 'non-vegetarian', 'vegan', 'pescatarian']) }),
  z.object({ freeFrom: z.enum(['dairy-free', 'gluten-free']), pressed: z.boolean() }),
])

export async function savePreference(input: unknown) {
  const result = changeSchema.safeParse(input)
  if (!result.success) {
    return false
  }

  try {
    const owner = await getPreferenceOwner()
    const current = (await preferenceService.get(owner)) ?? defaultPreferences
    await preferenceService.save(owner, applyPreferenceChange(current, result.data))
  } catch (error) {
    console.error('Unable to save recipe preferences.', error)
    return false
  }

  refresh()
  return true
}
