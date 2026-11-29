import { z } from 'zod'
import type { SignupPage } from '@small-bites/cms-types'

type SignupValidationMessages = Pick<
  SignupPage['form'],
  | 'nameRequiredMessage'
  | 'emailRequiredMessage'
  | 'invalidEmailMessage'
  | 'passwordRequiredMessage'
  | 'passwordMinLengthMessage'
>

export function createSignupSchema(messages?: SignupValidationMessages) {
  return z.object({
    name: z.string().trim().min(1, messages?.nameRequiredMessage),
    email: z
      .string()
      .trim()
      .toLowerCase()
      .min(1, messages?.emailRequiredMessage)
      .pipe(z.email(messages?.invalidEmailMessage)),
    password: z
      .string()
      .min(1, messages?.passwordRequiredMessage)
      .pipe(z.string().min(8, messages?.passwordMinLengthMessage)),
  })
}

export type SignupData = z.infer<ReturnType<typeof createSignupSchema>>
