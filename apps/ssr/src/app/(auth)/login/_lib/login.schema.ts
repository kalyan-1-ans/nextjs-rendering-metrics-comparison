import { z } from 'zod'
import type { LoginPage } from '@small-bites/cms-types'

type LoginValidationMessages = Pick<
  LoginPage['form'],
  'emailRequiredMessage' | 'invalidEmailMessage' | 'passwordRequiredMessage'
>

export function createLoginSchema(messages?: LoginValidationMessages) {
  return z.object({
    email: z
      .string()
      .trim()
      .toLowerCase()
      .min(1, messages?.emailRequiredMessage)
      .pipe(z.email(messages?.invalidEmailMessage)),
    password: z.string().min(1, messages?.passwordRequiredMessage),
  })
}

export type LoginData = z.infer<ReturnType<typeof createLoginSchema>>
