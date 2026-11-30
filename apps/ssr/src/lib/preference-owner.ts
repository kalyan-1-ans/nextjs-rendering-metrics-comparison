import 'server-only'

import { cache } from 'react'
import { cookies } from 'next/headers'
import { connection } from 'next/server'
import { z } from 'zod'
import { preferenceService, type PreferenceOwner } from '@small-bites/db'
import { auth } from '@/auth'
import { guestCookieName } from './guest'
import { defaultPreferences } from './preferences'

export const getPreferenceOwner = cache(async (): Promise<PreferenceOwner> => {
  await connection()
  const [session, cookieStore] = await Promise.all([auth(), cookies()])
  if (session?.user.id) {
    return { kind: 'user', userId: session.user.id }
  }

  const guestId = z.uuid().parse(cookieStore.get(guestCookieName)?.value)
  return { kind: 'guest', guestId }
})

export const getPreferences = cache(async () => {
  const owner = await getPreferenceOwner()
  return (await preferenceService.get(owner)) ?? defaultPreferences
})
