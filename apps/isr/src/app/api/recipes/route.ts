import 'server-only'
import { z } from 'zod'
import { getRecipes, type RecipeQueryOptions } from '@small-bites/cms-data'

const querySchema = z.object({
  q: z.string().trim().optional(),
  mealType: z.enum(['all', 'breakfast', 'brunch', 'lunch', 'dinner', 'snack']).optional(),
  sort: z.enum(['newest', 'oldest', 'quickest', 'title']).optional(),
  page: z.coerce.number().int().positive().optional(),
  limit: z.coerce.number().int().min(1).max(100).optional(),
}) satisfies z.ZodType<RecipeQueryOptions>

const headers = { 'Cache-Control': 'no-store' }

export async function GET(request: Request) {
  const query = querySchema.safeParse(Object.fromEntries(new URL(request.url).searchParams))

  if (!query.success) {
    return Response.json(
      {
        error: 'Invalid recipe query parameters.',
        issues: query.error.issues.map(({ path, message }) => ({
          parameter: path.join('.'),
          message,
        })),
      },
      { status: 400, headers },
    )
  }

  try {
    const recipes = await getRecipes(query.data)
    return Response.json(recipes, { headers })
  } catch (error) {
    console.error('Failed to fetch recipes.', error)
    return Response.json({ error: 'Unable to fetch recipes.' }, { status: 500, headers })
  }
}
