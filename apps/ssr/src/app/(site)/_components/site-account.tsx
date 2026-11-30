import { SiteHeaderAccount } from '@small-bites/ui/layout/site-header-account'
import { connection } from 'next/server'
import { ActiveLink } from '@/components/active-link'
import { auth, signOut } from '@/auth'

export async function SiteAccount() {
  await connection()
  const session = await auth()

  async function logOut() {
    'use server'
    await signOut({ redirectTo: '/' })
  }

  return (
    <SiteHeaderAccount
      linkComponent={ActiveLink}
      initial={session?.user.initial}
      onSignOut={logOut}
    />
  )
}
