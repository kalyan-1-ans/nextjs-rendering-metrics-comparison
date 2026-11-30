import 'server-only'
import { z } from 'zod'
import { getHomeRecipes } from '@small-bites/cms-data'
import { recipeSaveService } from '@small-bites/db'
import { resolvePreferenceOwner } from '../../_lib/owner'

const bodySchema = z.object({ recipeId: z.number().int().positive() })
const headers = { 'Cache-Control': 'no-store' }

async function parseRecipeId(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return null
  }
  const parsed = bodySchema.safeParse(body)
  return parsed.success ? parsed.data.recipeId : null
}

export async function PUT(request: Request) {
  const ownerResult = await resolvePreferenceOwner(request)
  if ('error' in ownerResult) {
    return Response.json({ error: ownerResult.error }, { status: ownerResult.status, headers })
  }

  const recipeId = await parseRecipeId(request)
  if (recipeId === null) {
    return Response.json({ error: 'A valid recipeId is required.' }, { status: 400, headers })
  }

  try {
    const recipes = await getHomeRecipes()
    if (!recipes.some((recipe) => recipe.id === recipeId)) {
      return Response.json({ error: 'Recipe not found.' }, { status: 404, headers })
    }

    await recipeSaveService.save(ownerResult.owner, recipeId)
    return Response.json({ saved: true }, { headers })
  } catch (error) {
    console.error('Failed to save a recipe.', error)
    return Response.json({ error: 'Unable to save the recipe.' }, { status: 500, headers })
  }
}

export async function DELETE(request: Request) {
  const ownerResult = await resolvePreferenceOwner(request)
  if ('error' in ownerResult) {
    return Response.json({ error: ownerResult.error }, { status: ownerResult.status, headers })
  }

  const recipeId = await parseRecipeId(request)
  if (recipeId === null) {
    return Response.json({ error: 'A valid recipeId is required.' }, { status: 400, headers })
  }

  try {
    await recipeSaveService.remove(ownerResult.owner, recipeId)
    return Response.json({ saved: false }, { headers })
  } catch (error) {
    console.error('Failed to remove a saved recipe.', error)
    return Response.json({ error: 'Unable to remove the saved recipe.' }, { status: 500, headers })
  }
}
