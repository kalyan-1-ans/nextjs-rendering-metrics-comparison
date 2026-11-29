import { loadEnvConfig } from '@next/env'
import { defineConfig, env } from 'prisma/config'

loadEnvConfig(import.meta.dirname, process.env.NODE_ENV !== 'production')

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    url: env('DATABASE_URL'),
  },
})
