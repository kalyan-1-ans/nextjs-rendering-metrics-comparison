import 'server-only'

import { db } from './client'
import { hashPassword, verifyPassword } from './password'
import type { CreateUserInput, UserCredentials } from './types'

export const userService = {
  async authenticate({ email, password }: UserCredentials) {
    const user = await db.user.findUnique({
      where: { email },
      select: { id: true, name: true, email: true, passwordHash: true },
    })

    if (!user || !(await verifyPassword(password, user.passwordHash))) {
      return null
    }

    return { id: user.id, name: user.name, email: user.email }
  },

  async create({ name, email, password }: CreateUserInput) {
    return db.user.create({
      data: { name, email, passwordHash: await hashPassword(password) },
      select: { id: true },
    })
  },
}
