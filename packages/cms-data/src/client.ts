import { PayloadSDK } from '@payloadcms/sdk'
import { setTimeout } from 'node:timers/promises'
import type { Config } from '@small-bites/cms-types/generated'

const CMS_REQUEST_DELAY_MS = 1000

export type CMSClient = PayloadSDK<Config>

export function createCMSClient() {
  const origin = process.env.CMS_URL
  if (!origin) {
    throw new Error('CMS_URL is required. Configure it in the consuming app.')
  }

  return new PayloadSDK<Config>({
    baseURL: new URL('/api', origin).toString(),
    baseInit: { cache: 'no-store' },
    fetch: async (url, init) => {
      await setTimeout(CMS_REQUEST_DELAY_MS)
      return fetch(url, { ...init, signal: AbortSignal.timeout(15000) })
    },
  })
}
