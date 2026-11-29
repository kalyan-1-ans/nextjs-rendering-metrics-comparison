import { createCMSClient } from './client'

export async function getSignupContent() {
  const cms = createCMSClient()

  return cms.findGlobal({ slug: 'signup-page', depth: 0, draft: false })
}
