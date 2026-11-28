'use server'

import { setTimeout as delay } from 'node:timers/promises'
import { createContactSchema, type ContactData } from './contact.schema'

const schema = createContactSchema()

export type ContactActionResult = { success: true; data: ContactData } | { success: false }

export async function submitContact(data: unknown): Promise<ContactActionResult> {
  const result = schema.safeParse(data)
  if (!result.success) {
    return { success: false }
  }

  await delay(2000)
  return { success: true, data: result.data }
}
