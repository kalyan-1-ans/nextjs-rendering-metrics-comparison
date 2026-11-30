'use client'

import { useState, type ReactNode } from 'react'
import { Provider as JotaiProvider } from 'jotai'
import { QueryClientProvider } from '@tanstack/react-query'
import { SessionProvider } from 'next-auth/react'
import { createQueryClient } from '@/state/query-client'

// Devtools must install store instrumentation before JotaiProvider creates its
// store. Keep this import synchronous in development and absent in production.
const Devtools =
  process.env.NODE_ENV === 'development'
    ? (require('./devtools') as typeof import('./devtools')).default
    : null

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(createQueryClient)

  return (
    <JotaiProvider>
      <QueryClientProvider client={queryClient}>
        <SessionProvider>{children}</SessionProvider>
        {Devtools ? <Devtools /> : null}
      </QueryClientProvider>
    </JotaiProvider>
  )
}
