import { z } from 'zod'

export type SearchParams = Record<string, string | string[] | undefined>

const filterSchema = z.object({
  mealType: z.enum(['all', 'breakfast', 'brunch', 'lunch', 'dinner', 'snack']).catch('all'),
  sort: z.enum(['newest', 'oldest', 'quickest', 'title']).catch('newest'),
  page: z.coerce.number().int().positive().catch(1),
})

export type RecipeFilters = z.infer<typeof filterSchema>

export function parseRecipeFilters(params: SearchParams): RecipeFilters {
  return filterSchema.parse(params)
}
