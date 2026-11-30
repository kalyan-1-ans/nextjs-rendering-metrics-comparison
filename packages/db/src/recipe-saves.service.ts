import 'server-only'

import { db } from './client'
import type { PreferenceOwner } from './types'

function ownerWhere(owner: PreferenceOwner) {
  return owner.kind === 'user' ? { userId: owner.userId } : { guestId: owner.guestId }
}

export const recipeSaveService = {
  async save(owner: PreferenceOwner, recipeId: number): Promise<void> {
    await db.recipeSave.createMany({
      data: [{ ...ownerWhere(owner), recipeId }],
      skipDuplicates: true,
    })
  },

  async remove(owner: PreferenceOwner, recipeId: number): Promise<void> {
    await db.recipeSave.deleteMany({ where: { ...ownerWhere(owner), recipeId } })
  },

  async mostSaved(recipeIds: number[], limit = 5) {
    if (!recipeIds.length) return []

    return db.recipeSave.groupBy({
      by: ['recipeId'],
      where: { recipeId: { in: recipeIds } },
      _count: { recipeId: true },
      orderBy: [{ _count: { recipeId: 'desc' } }, { recipeId: 'asc' }],
      take: limit,
    })
  },
}
