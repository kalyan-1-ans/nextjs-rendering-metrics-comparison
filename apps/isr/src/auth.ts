import 'server-only'

import NextAuth from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import { createLoginSchema } from '@/app/(auth)/login/_lib/login.schema'
import { authenticateUser } from '@/server/users'

const schema = createLoginSchema()

export const { handlers, auth, signIn, signOut } = NextAuth({
  pages: { signIn: '/login' },
  session: { strategy: 'jwt' },
  // Localhost cookies span ports; keep this app separate from the other demos.
  cookies: {
    sessionToken: { name: 'small-bites-isr.session-token' },
    callbackUrl: { name: 'small-bites-isr.callback-url' },
    csrfToken: { name: 'small-bites-isr.csrf-token' },
  },
  providers: [
    Credentials({
      credentials: { email: { type: 'email' }, password: { type: 'password' } },
      async authorize(credentials) {
        const result = schema.safeParse(credentials)
        return result.success ? authenticateUser(result.data) : null
      },
    }),
  ],
  callbacks: {
    session({ session, token }) {
      if (token.sub) {
        session.user.id = token.sub
      }
      return session
    },
  },
})
