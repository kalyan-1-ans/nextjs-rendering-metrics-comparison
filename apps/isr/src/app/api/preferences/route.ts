import { z } from 'zod'
import { preferenceService } from '@small-bites/db'
import type { PreferenceOwner } from '@small-bites/db/types'
import { auth } from '@/auth'

const guestIdSchema = z.uuid()
const preferencesSchema = z.object({
  dietStyle: z.enum(['any', 'vegetarian', 'non-vegetarian', 'vegan', 'pescatarian']),
  freeFrom: z.array(z.enum(['dairy-free', 'gluten-free'])),
})

async function getOwner(request: Request): Promise<PreferenceOwner | null> {
  const session = await auth()
  if (session?.user.id) {
    return { kind: 'user', userId: session.user.id }
  }

  const userId = guestIdSchema.safeParse(request.headers.get('x-user-id'))
  return userId.success ? { kind: 'guest', guestId: userId.data } : null
}

export async function GET(request: Request) {
  const owner = await getOwner(request)
  if (!owner) {
    return Response.json({ error: 'A valid user ID is required.' }, { status: 400 })
  }

  const preferences = await preferenceService.get(owner)
  return Response.json({ preferences }, { headers: { 'Cache-Control': 'no-store' } })
}

export async function PUT(request: Request) {
  const owner = await getOwner(request)
  if (!owner) {
    return Response.json({ error: 'A valid user ID is required.' }, { status: 400 })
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

  const preferences = await preferenceService.save(owner, parsed.data)
  return Response.json({ preferences }, { headers: { 'Cache-Control': 'no-store' } })
}
