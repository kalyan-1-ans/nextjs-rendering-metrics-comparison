'use server'

import { signIn } from '@/auth'
import { Prisma } from '@/generated/prisma/client'
import { createUser } from '@/server/users'
import { createSignupSchema } from './signup.schema'

const schema = createSignupSchema()

export type SignupResult =
  | { success: true }
  | { success: false; reason: 'email-in-use' | 'error' | 'sign-in-failed' }

export async function signup(data: unknown): Promise<SignupResult> {
  const result = schema.safeParse(data)
  if (!result.success) {
    return { success: false, reason: 'error' }
  }

  try {
    await createUser(result.data)
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
      return { success: false, reason: 'email-in-use' }
    }
    console.error('Unable to create account.')
    return { success: false, reason: 'error' }
  }

  try {
    await signIn('credentials', {
      email: result.data.email,
      password: result.data.password,
      redirect: false,
      redirectTo: '/',
    })
    return { success: true }
  } catch {
    console.error('Account created, but automatic sign-in failed.')
    return { success: false, reason: 'sign-in-failed' }
  }
}
