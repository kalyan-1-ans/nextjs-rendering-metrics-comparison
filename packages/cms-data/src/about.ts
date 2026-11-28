import { createCMSClient } from './client'

export async function getAboutContent() {
  const cms = createCMSClient()

  return cms.findGlobal({ slug: 'about-page', depth: 0, draft: false })
}
