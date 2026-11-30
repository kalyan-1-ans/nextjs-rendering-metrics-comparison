'use client'

import { SessionProvider, signOut, useSession } from 'next-auth/react'
import { SiteLayout, type SiteLayoutProps } from '@small-bites/ui/layout/site-layout'
import { ActiveLink } from '@/components/active-link'
import { useAtom, useAtomValue, useSetAtom } from 'jotai'
import { authStateAtom, authSessionAtom, guestUserIdAtom } from '@/state/auth/atom'
import { useEffect } from 'react'

type AuthenticatedSiteLayoutProps = Pick<SiteLayoutProps, 'site' | 'badge' | 'children'>

function SiteLayoutWithSession(props: AuthenticatedSiteLayoutProps) {
  const setAuthSession = useSetAtom(authSessionAtom)
  const session = useSession()
  const { isLoadingAuth, isLoggedIn, initial, status } = useAtomValue(authStateAtom)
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
    <SiteLayout
      {...props}
      isLoadingAuth={isLoadingAuth}
      linkComponent={ActiveLink}
      isLoggedIn={isLoggedIn}
      initial={initial}
      onSignOut={() => void signOut({ redirectTo: '/' })}
    >
      {props.children}
    </SiteLayout>
  )
}

export function AuthenticatedSiteLayout(props: AuthenticatedSiteLayoutProps) {
  return (
    <SessionProvider>
      <SiteLayoutWithSession {...props} />
    </SessionProvider>
  )
}
