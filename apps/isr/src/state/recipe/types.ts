import type { RecipeQueryOptions } from '@small-bites/cms-data'

export type { RecipeQueryOptions, RecipeQueryResult } from '@small-bites/cms-data'

export type RecipeListParams = Omit<RecipeQueryOptions, 'q'>
