import type { GlobalConfig } from 'payload'

import { globalContentAccess } from '../access/content'
import { copyGroup } from '../fields/copy'
import { revalidateContent } from '../hooks/revalidate-content'

export const SignupPage: GlobalConfig = {
  slug: 'signup-page',
  label: 'Signup page',
  typescript: { interface: 'SignupPage' },
  admin: { group: 'Pages' },
  access: globalContentAccess,
  versions: { drafts: true },
  hooks: { afterChange: [revalidateContent('/signup')] },
  fields: [
    copyGroup('metadata', ['title', 'description']),
    copyGroup('navigation', ['homeLabel', 'accountPrompt', 'accountLinkLabel']),
    copyGroup(
      'form',
      [
        'heading',
        'nameLabel',
        'namePlaceholder',
        'emailLabel',
        'emailPlaceholder',
        'passwordLabel',
        'passwordPlaceholder',
        'submitLabel',
        'nameRequiredMessage',
        'emailRequiredMessage',
        'invalidEmailMessage',
        'passwordRequiredMessage',
        'passwordMinLengthMessage',
        'emailInUseMessage',
        'errorMessage',
        'signInErrorMessage',
      ],
      'Interface copy only. Visitor registration is handled outside the CMS.',
    ),
  ],
}
