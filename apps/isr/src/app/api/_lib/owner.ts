import { z } from 'zod'
import type { PreferenceOwner } from '@small-bites/db/types'
import { auth } from '@/auth'

const guestIdSchema = z.uuid()

type OwnerResult =
  | { owner: PreferenceOwner }
  | { error: string; status: 400 | 403 }

export async function resolvePreferenceOwner(
  request: Request,
  requestedId?: string | null,
): Promise<OwnerResult> {
  const session = await auth()
  const userId = session?.user.id

  if (userId) {
    if (requestedId && requestedId !== userId) {
      return { error: 'The requested user does not match the signed-in user.', status: 403 }
    }
    return { owner: { kind: 'user', userId } }
  }

  const guestId = guestIdSchema.safeParse(requestedId ?? request.headers.get('x-user-id'))
  if (!guestId.success) {
    return { error: 'A valid user ID is required.', status: 400 }
  }

  return { owner: { kind: 'guest', guestId: guestId.data } }
}
