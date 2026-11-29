import 'server-only'

import type { LoginData } from '@/app/(auth)/login/_lib/login.schema'
import type { SignupData } from '@/app/(auth)/signup/_lib/signup.schema'
import { db } from './db'
import { hashPassword, verifyPassword } from './password'

export async function authenticateUser({ email, password }: LoginData) {
  const user = await db.user.findUnique({
    where: { email },
    select: { id: true, name: true, email: true, passwordHash: true },
  })

  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    return null
  }

  return { id: user.id, name: user.name, email: user.email }
}

export async function createUser({ name, email, password }: SignupData) {
  return db.user.create({
    data: { name, email, passwordHash: await hashPassword(password) },
    select: { id: true },
  })
}
