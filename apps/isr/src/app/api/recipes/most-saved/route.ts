import 'server-only'
import { getHomeRecipes } from '@small-bites/cms-data'
import { recipeSaveService } from '@small-bites/db'

const headers = { 'Cache-Control': 'no-store' }

export async function GET() {
  try {
    const recipes = await getHomeRecipes()
    const counts = await recipeSaveService.mostSaved(recipes.map(({ id }) => id), 5)
    const recipesById = new Map(recipes.map((recipe) => [recipe.id, recipe]))
    const mostSaved = counts.flatMap(({ recipeId, _count }) => {
      const recipe = recipesById.get(recipeId)
      return recipe ? [{ ...recipe, savedCount: _count.recipeId }] : []
    })

    return Response.json({ recipes: mostSaved }, { headers })
  } catch (error) {
    console.error('Failed to fetch most-saved recipes.', error)
    return Response.json({ error: 'Unable to fetch most-saved recipes.' }, { status: 500, headers })
  }
}
