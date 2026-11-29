'use client'

import { SessionProvider, signOut, useSession } from 'next-auth/react'
import { SiteLayout, type SiteLayoutProps } from '@small-bites/ui/layout/site-layout'
import { ActiveLink } from '@/components/active-link'

type AuthenticatedSiteLayoutProps = Pick<SiteLayoutProps, 'site' | 'badge' | 'children'>

function SiteLayoutWithSession(props: AuthenticatedSiteLayoutProps) {
  const { data: session } = useSession()
  const user = session?.user
  const displayName = user?.name ?? user?.email ?? user?.id ?? ''

  return (
    <SiteLayout
      {...props}
      linkComponent={ActiveLink}
      {...(user
        ? {
            isLoggedIn: true,
            account: {
              initial: displayName.charAt(0).toUpperCase(),
              'aria-label': displayName,
              onSignOut: () => {
                void signOut({ redirectTo: '/' })
              },
            },
          }
        : { isLoggedIn: false })}
    />
  )
}

export function AuthenticatedSiteLayout(props: AuthenticatedSiteLayoutProps) {
  return (
    <SessionProvider>
      <SiteLayoutWithSession {...props} />
    </SessionProvider>
  )
}
