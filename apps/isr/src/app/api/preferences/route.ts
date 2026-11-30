import { z } from 'zod'
import { preferenceService } from '@small-bites/db'
import { resolvePreferenceOwner } from '../_lib/owner'

const preferencesSchema = z.object({
  dietStyle: z.enum(['any', 'vegetarian', 'non-vegetarian', 'vegan', 'pescatarian']),
  freeFrom: z.array(z.enum(['dairy-free', 'gluten-free'])),
})

function getOwner(request: Request) {
  return resolvePreferenceOwner(request, request.headers.get('x-user-id'))
}

export async function GET(request: Request) {
  const ownerResult = await getOwner(request)
  if ('error' in ownerResult) {
    return Response.json({ error: ownerResult.error }, { status: ownerResult.status })
  }

  const preferences = await preferenceService.get(ownerResult.owner)
  return Response.json({ preferences }, { headers: { 'Cache-Control': 'no-store' } })
}

export async function PUT(request: Request) {
  const ownerResult = await getOwner(request)
  if ('error' in ownerResult) {
    return Response.json({ error: ownerResult.error }, { status: ownerResult.status })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Send a valid JSON preference selection.' }, { status: 400 })
  }

  const parsed = preferencesSchema.safeParse(body)
  if (!parsed.success) {
    return Response.json({ error: 'The preference selection is invalid.' }, { status: 400 })
  }

  const preferences = await preferenceService.save(ownerResult.owner, parsed.data)
  return Response.json({ preferences }, { headers: { 'Cache-Control': 'no-store' } })
}
