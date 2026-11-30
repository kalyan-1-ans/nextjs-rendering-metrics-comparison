import { atom } from 'jotai'
import type { HomeRecipe, RecipeSort } from '@small-bites/cms-data'

export type RecipeFilterState = {
  mealType: 'all' | HomeRecipe['mealType']
  sort: RecipeSort
}

export const defaultRecipeFilters: RecipeFilterState = {
  mealType: 'all',
  sort: 'newest',
}

export const recipeFilterAtom = atom<RecipeFilterState>(defaultRecipeFilters)

if (process.env.NODE_ENV === 'development') {
  recipeFilterAtom.debugLabel = 'recipeFilterAtom'
}
