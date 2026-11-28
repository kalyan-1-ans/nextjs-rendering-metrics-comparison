import { createCMSClient } from './client'

export async function getSiteSettings() {
  const cms = createCMSClient()

  return cms.findGlobal({ slug: 'site-settings', depth: 0, draft: false })
}
