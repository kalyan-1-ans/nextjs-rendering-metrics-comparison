import 'server-only'

import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '@/generated/prisma/client'

const databaseURL = process.env.DATABASE_URL

if (!databaseURL) {
  throw new Error('DATABASE_URL is required. Configure apps/isr/.env.local.')
}

const globalDb = globalThis as typeof globalThis & { smallBitesIsrDb?: PrismaClient }

export const db =
  globalDb.smallBitesIsrDb ??
  new PrismaClient({
    adapter: new PrismaPg({
      connectionString: databaseURL,
      connectionTimeoutMillis: 5000,
    }),
  })

if (process.env.NODE_ENV !== 'production') {
  globalDb.smallBitesIsrDb = db
}
