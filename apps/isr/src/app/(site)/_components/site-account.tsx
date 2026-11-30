'use client'

import { signOut, useSession } from 'next-auth/react'
import { SiteHeaderAccount } from '@small-bites/ui/layout/site-header-account'
import { ActiveLink } from '@/components/active-link'
import { useAtom, useAtomValue, useSetAtom } from 'jotai'
import { authStateAtom, authSessionAtom, guestUserIdAtom } from '@/state/auth/atom'
import { useEffect } from 'react'

export function SiteAccount() {
  const setAuthSession = useSetAtom(authSessionAtom)
  const session = useSession()
  const { isLoadingAuth, initial, status } = useAtomValue(authStateAtom)
  const [guestUserId, setGuestUserId] = useAtom(guestUserIdAtom)

  useEffect(() => {
    setAuthSession(session)
  }, [session, setAuthSession])

  useEffect(() => {
    if (status === 'unauthenticated' && !guestUserId) {
      setGuestUserId(crypto.randomUUID())
    }
  }, [status, guestUserId, setGuestUserId])

  return (
    <SiteHeaderAccount
      isLoadingAuth={isLoadingAuth}
      linkComponent={ActiveLink}
      initial={initial}
      onSignOut={() => void signOut({ redirectTo: '/' })}
    />
  )
}
