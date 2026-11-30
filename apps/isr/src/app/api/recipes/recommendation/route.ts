import 'server-only'
import { getRecipeRecommendation } from '@small-bites/cms-data'
import { preferenceService } from '@small-bites/db'
import { defaultPreferences } from '@/state/preferences/defaults'
import { resolvePreferenceOwner } from '../../_lib/owner'

const headers = { 'Cache-Control': 'no-store' }

export async function GET(request: Request) {
  const userId = new URL(request.url).searchParams.get('userId')
  if (!userId) {
    return Response.json({ error: 'The userId query parameter is required.' }, { status: 400, headers })
  }

  const ownerResult = await resolvePreferenceOwner(request, userId)
  if ('error' in ownerResult) {
    return Response.json({ error: ownerResult.error }, { status: ownerResult.status, headers })
  }

  try {
    const savedPreferences = await preferenceService.get(ownerResult.owner)
    const preferences = savedPreferences ?? defaultPreferences
    const recipe = await getRecipeRecommendation(preferences)

    return Response.json({ recipe }, { headers })
  } catch (error) {
    console.error('Failed to fetch a recipe recommendation.', error)
    return Response.json({ error: 'Unable to fetch a recipe recommendation.' }, { status: 500, headers })
  }
}
