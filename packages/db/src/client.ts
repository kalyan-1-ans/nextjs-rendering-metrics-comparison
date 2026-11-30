import 'server-only'

import { setTimeout } from 'node:timers/promises'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from './generated/prisma/client'

const databaseURL = process.env.DATABASE_URL

if (!databaseURL) {
  throw new Error('DATABASE_URL is required in the consuming application environment.')
}

const globalDb = globalThis as typeof globalThis & { smallBitesDb?: PrismaClient }

const client =
  globalDb.smallBitesDb ??
  new PrismaClient({
    adapter: new PrismaPg({
      connectionString: databaseURL,
      connectionTimeoutMillis: 5000,
    }),
  })

if (process.env.NODE_ENV !== 'production') {
  globalDb.smallBitesDb = client
}

export const db = client.$extends({
  query: {
    async $allOperations({ args, query }) {
      await setTimeout(1000)
      return query(args)
    },
  },
})
