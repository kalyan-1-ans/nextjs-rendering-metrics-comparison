import { createCMSClient } from './client'

export async function getContactContent() {
  const cms = createCMSClient()

  return cms.findGlobal({ slug: 'contact-page', depth: 0, draft: false })
}
