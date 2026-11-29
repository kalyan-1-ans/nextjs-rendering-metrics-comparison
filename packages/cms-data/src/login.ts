import { createCMSClient } from './client'

export async function getLoginContent() {
  const cms = createCMSClient()

  return cms.findGlobal({ slug: 'login-page', depth: 0, draft: false })
}
