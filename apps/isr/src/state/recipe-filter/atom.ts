import { atom } from 'jotai'
import type { HomeRecipe, RecipeSort } from '@small-bites/cms-data'

export type RecipeFilterState = {
  mealType: 'all' | HomeRecipe['mealType']
  sort: RecipeSort
}

export const recipeFilterAtom = atom<RecipeFilterState>({
  mealType: 'all',
  sort: 'newest',
})
