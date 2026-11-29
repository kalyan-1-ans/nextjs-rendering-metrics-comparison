import { environmentManager, QueryClient } from '@tanstack/react-query'

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // Prerender cached data without reading the current time in Client Components.
        staleTime: environmentManager.isServer() ? 'static' : 5 * 60_000,
        retry: 3,
      },
    },
  })
}
