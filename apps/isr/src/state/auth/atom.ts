'use client'

import { atom } from 'jotai'
import type { SessionContextValue } from 'next-auth/react'
import { atomWithStorage } from 'jotai/utils'

type AuthSessionState = Pick<SessionContextValue, 'data' | 'status'>
type AuthState = {
  status: SessionContextValue['status']
  initial?: string
  userId?: string
  isLoadingAuth: boolean
  isLoggedIn: boolean
}

export const guestUserIdAtom = atomWithStorage<string>('small-bites.guest-userId', '')
export const authSessionAtom = atom<AuthSessionState | null>(null)

export const authStateAtom = atom<AuthState>(
  (get): AuthState => {
    const authSession = get(authSessionAtom)

    return {
      status: authSession?.status ?? 'loading',
      initial: authSession?.data?.user?.initial,
      userId: authSession?.data?.user?.id,
      isLoadingAuth: authSession?.status === 'loading',
      isLoggedIn: authSession?.status === 'authenticated'
    }
  },
)

export const userIdAtom = atom((get) => {
  const authData = get(authStateAtom)
  const guestUserId = get(guestUserIdAtom);

  if (authData.status === 'authenticated') {
    return authData.userId
  }

  if (authData.status === 'unauthenticated') {
    return guestUserId
  }

  return undefined
})

if (process.env.NODE_ENV === 'development') {
  guestUserIdAtom.debugLabel = 'guestUserIdAtom'
  authSessionAtom.debugLabel = 'authSessionAtom'
  authStateAtom.debugLabel = 'authStateAtom'
  userIdAtom.debugLabel = 'userIdAtom'
}
