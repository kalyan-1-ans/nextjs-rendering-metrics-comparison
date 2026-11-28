'use client'

import { useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import type { ContactPage } from '@small-bites/cms-types'
import { Button } from '@small-bites/ui/forms/button'
import { Form, FormRow } from '@small-bites/ui/forms/form'
import { FormField } from '@small-bites/ui/forms/form-field'
import { TextInput } from '@small-bites/ui/forms/text-input'
import { TextArea } from '@small-bites/ui/forms/text-area'
import { Stack } from '@small-bites/ui/layout/stack'
import { Text } from '@small-bites/ui/typography/text'
import { submitContact } from '../_lib/contact.action'
import { createContactSchema, type ContactData } from '../_lib/contact.schema'

interface ContactFormProps {
  copy: ContactPage['form']
  privacyCopy: string
}

export function ContactForm({ copy, privacyCopy }: ContactFormProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(createContactSchema(copy)),
    defaultValues: { name: '', email: '', message: '' },
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
    shouldFocusError: true,
  })

  async function onSubmit(value: ContactData) {
    try {
      const result = await submitContact(value)
      if (result.success) {
        startTransition(() => router.push('/contact/confirmation'))
      } else {
        setError('root.server', { message: copy.errorMessage })
      }
    } catch {
      setError('root.server', { message: copy.errorMessage })
    }
  }

  return (
    <Form
      noValidate
      aria-label={copy.submitLabel}
      aria-describedby="contact-privacy"
      onSubmit={handleSubmit(onSubmit)}
    >
      <FormRow>
        <FormField
          label={copy.nameLabel}
          htmlFor="contact-name"
          invalid={Boolean(errors.name)}
          errorMessage={errors.name?.message}
        >
          <TextInput
            id="contact-name"
            autoComplete="name"
            placeholder={copy.namePlaceholder}
            required
            {...register('name')}
          />
        </FormField>
        <FormField
          label={copy.emailLabel}
          htmlFor="contact-email"
          invalid={Boolean(errors.email)}
          errorMessage={errors.email?.message}
        >
          <TextInput
            id="contact-email"
            type="email"
            autoComplete="email"
            placeholder={copy.emailPlaceholder}
            required
            {...register('email')}
          />
        </FormField>
      </FormRow>
      <FormField
        label={copy.messageLabel}
        htmlFor="contact-message"
        invalid={Boolean(errors.message)}
        errorMessage={errors.message?.message}
      >
        <TextArea
          id="contact-message"
          placeholder={copy.messagePlaceholder}
          required
          rows={5}
          {...register('message')}
        />
      </FormField>
      <Stack gap="sm" align="start">
        {errors.root?.server ? (
          <Text role="alert" tone="error">
            {errors.root.server.message}
          </Text>
        ) : null}
        <Button type="submit" loading={isSubmitting || isPending}>
          {copy.submitLabel}
        </Button>
        <Text id="contact-privacy" variant="caption" tone="muted">
          {privacyCopy}
        </Text>
      </Stack>
    </Form>
  )
}
