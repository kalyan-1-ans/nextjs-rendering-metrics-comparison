import { z } from 'zod'
import type { ContactPage } from '@small-bites/cms-types'

type ContactValidationMessages = Pick<
  ContactPage['form'],
  'nameRequiredMessage' | 'emailRequiredMessage' | 'invalidEmailMessage' | 'messageRequiredMessage'
>

export function createContactSchema(messages: Partial<ContactValidationMessages> = {}) {
  return z.object({
    name: z.string().trim().min(1, messages.nameRequiredMessage),
    email: z
      .string()
      .trim()
      .min(1, messages.emailRequiredMessage)
      .pipe(z.email(messages.invalidEmailMessage)),
    message: z.string().trim().min(1, messages.messageRequiredMessage),
  })
}

export type ContactData = z.infer<ReturnType<typeof createContactSchema>>
