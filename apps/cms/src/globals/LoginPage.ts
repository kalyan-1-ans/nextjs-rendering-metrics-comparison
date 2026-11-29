import type { GlobalConfig } from 'payload'

import { globalContentAccess } from '../access/content'
import { copyGroup } from '../fields/copy'
import { revalidateContent } from '../hooks/revalidate-content'

export const LoginPage: GlobalConfig = {
  slug: 'login-page',
  label: 'Login page',
  typescript: { interface: 'LoginPage' },
  admin: { group: 'Pages' },
  access: globalContentAccess,
  versions: { drafts: true },
  hooks: { afterChange: [revalidateContent('/login')] },
  fields: [
    copyGroup('metadata', ['title', 'description']),
    copyGroup('navigation', ['homeLabel', 'accountPrompt', 'accountLinkLabel']),
    copyGroup(
      'form',
      [
        'heading',
        'emailLabel',
        'emailPlaceholder',
        'passwordLabel',
        'passwordPlaceholder',
        'submitLabel',
        'emailRequiredMessage',
        'invalidEmailMessage',
        'passwordRequiredMessage',
        'invalidCredentialsMessage',
        'errorMessage',
      ],
      'Interface copy only. Visitor authentication is handled outside the CMS.',
    ),
  ],
}
