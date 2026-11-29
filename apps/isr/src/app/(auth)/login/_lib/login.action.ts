'use server'

import { CredentialsSignin } from 'next-auth'
import { signIn } from '@/auth'
import { createLoginSchema } from './login.schema'

const schema = createLoginSchema()

export type LoginResult =
  | { success: true }
  | { success: false; reason: 'invalid-credentials' | 'error' }

export async function login(data: unknown): Promise<LoginResult> {
  const result = schema.safeParse(data)
  if (!result.success) {
    return { success: false, reason: 'invalid-credentials' }
  }

  try {
    await signIn('credentials', { ...result.data, redirect: false, redirectTo: '/' })
    return { success: true }
  } catch (error) {
    if (error instanceof CredentialsSignin) {
      return { success: false, reason: 'invalid-credentials' }
    }
    console.error('Unable to complete login.')
    return { success: false, reason: 'error' }
  }
}
