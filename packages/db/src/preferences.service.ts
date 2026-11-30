import 'server-only'

import { db } from './client'
import { DietStyle as StoredDietStyle, FreeFrom as StoredFreeFrom } from './generated/prisma/enums'
import type { DietStyle, FreeFrom, PreferenceOwner, Preferences } from './types'

const dietStyles = {
  any: StoredDietStyle.ANY,
  vegetarian: StoredDietStyle.VEGETARIAN,
  'non-vegetarian': StoredDietStyle.NON_VEGETARIAN,
  vegan: StoredDietStyle.VEGAN,
  pescatarian: StoredDietStyle.PESCATARIAN,
} satisfies Record<DietStyle, StoredDietStyle>

const publicDietStyles = {
  [StoredDietStyle.ANY]: 'any',
  [StoredDietStyle.VEGETARIAN]: 'vegetarian',
  [StoredDietStyle.NON_VEGETARIAN]: 'non-vegetarian',
  [StoredDietStyle.VEGAN]: 'vegan',
  [StoredDietStyle.PESCATARIAN]: 'pescatarian',
} satisfies Record<StoredDietStyle, DietStyle>

const freeFromOptions = {
  'dairy-free': StoredFreeFrom.DAIRY_FREE,
  'gluten-free': StoredFreeFrom.GLUTEN_FREE,
} satisfies Record<FreeFrom, StoredFreeFrom>

const publicFreeFromOptions = {
  [StoredFreeFrom.DAIRY_FREE]: 'dairy-free',
  [StoredFreeFrom.GLUTEN_FREE]: 'gluten-free',
} satisfies Record<StoredFreeFrom, FreeFrom>

const preferenceSelection = { dietStyle: true, freeFrom: true } as const

function ownerWhere(owner: PreferenceOwner) {
  return owner.kind === 'user' ? { userId: owner.userId } : { guestId: owner.guestId }
}

function toPreferences(record: {
  dietStyle: StoredDietStyle
  freeFrom: StoredFreeFrom[]
}): Preferences {
  return {
    dietStyle: publicDietStyles[record.dietStyle],
    freeFrom: record.freeFrom.map((value) => publicFreeFromOptions[value]),
  }
}

export const preferenceService = {
  async get(owner: PreferenceOwner): Promise<Preferences | null> {
    const record = await db.userPreference.findUnique({
      where: ownerWhere(owner),
      select: preferenceSelection,
    })

    return record ? toPreferences(record) : null
  },

  async save(owner: PreferenceOwner, preferences: Preferences): Promise<Preferences> {
    const where = ownerWhere(owner)
    const data = {
      dietStyle: dietStyles[preferences.dietStyle],
      freeFrom: preferences.freeFrom.map((value) => freeFromOptions[value]),
    }
    const record = await db.userPreference.upsert({
      where,
      create: { ...where, ...data },
      update: data,
      select: preferenceSelection,
    })

    return toPreferences(record)
  },
}
