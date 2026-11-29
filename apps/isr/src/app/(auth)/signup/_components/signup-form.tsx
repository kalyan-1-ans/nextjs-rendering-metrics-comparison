'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { getSession } from 'next-auth/react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import type { SignupPage } from '@small-bites/cms-types'
import { SiteLogo } from '@small-bites/ui/brand/site-logo'
import { Card, CardHeader, CardContent, CardFooter } from '@small-bites/ui/content/card'
import { Button } from '@small-bites/ui/forms/button'
import { Form } from '@small-bites/ui/forms/form'
import { TextInput } from '@small-bites/ui/forms/text-input'
import { TextLink } from '@small-bites/ui/navigation/text-link'
import { Heading } from '@small-bites/ui/typography/heading'
import { Text } from '@small-bites/ui/typography/text'
import { signup } from '../_lib/signup.action'
import { createSignupSchema, type SignupData } from '../_lib/signup.schema'

interface SignupFormProps {
  copy: SignupPage['form']
  navigation: SignupPage['navigation']
  siteName: string
}

export function SignupForm({ copy, navigation, siteName }: SignupFormProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(createSignupSchema(copy)),
    defaultValues: { name: '', email: '', password: '' },
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
    shouldFocusError: true,
  })

  async function onSubmit(value: SignupData) {
    try {
      const result = await signup(value)
      if (result.success) {
        await getSession()
        startTransition(() => router.replace('/'))
      } else if (result.reason === 'email-in-use') {
        setError('email', { message: copy.emailInUseMessage }, { shouldFocus: true })
      } else {
        setError('root.server', {
          message: result.reason === 'sign-in-failed' ? copy.signInErrorMessage : copy.errorMessage,
        })
      }
    } catch {
      setError('root.server', { message: copy.errorMessage })
    }
  }

  return (
    <Card width="form">
      <CardHeader>
        <Link href="/" aria-label={navigation.homeLabel}>
          <SiteLogo>{siteName}</SiteLogo>
        </Link>
        <Heading as="h1" size="section">
          {copy.heading}
        </Heading>
      </CardHeader>
      <CardContent>
        <Form
          noValidate
          aria-label={copy.heading}
          method="post"
          aria-describedby={errors.root?.server ? 'signup-error' : undefined}
          onSubmit={handleSubmit(onSubmit)}
        >
          <TextInput
            label={copy.nameLabel}
            id="signup-name"
            invalid={Boolean(errors.name)}
            errorMessage={errors.name?.message}
            autoComplete="name"
            placeholder={copy.namePlaceholder}
            required
            {...register('name')}
          />
          <TextInput
            label={copy.emailLabel}
            id="signup-email"
            invalid={Boolean(errors.email)}
            errorMessage={errors.email?.message}
            type="email"
            autoComplete="email"
            placeholder={copy.emailPlaceholder}
            required
            {...register('email')}
          />
          <TextInput
            label={copy.passwordLabel}
            id="signup-password"
            invalid={Boolean(errors.password)}
            errorMessage={errors.password?.message}
            type="password"
            autoComplete="new-password"
            placeholder={copy.passwordPlaceholder}
            required
            {...register('password')}
          />
          {errors.root?.server ? (
            <Text id="signup-error" role="alert" tone="error">
              {errors.root.server.message}
            </Text>
          ) : null}
          <Button type="submit" loading={isSubmitting || isPending}>
            {copy.submitLabel}
          </Button>
        </Form>
      </CardContent>
      <CardFooter>
        <Text variant="caption" tone="muted">
          {navigation.accountPrompt}{' '}
          <TextLink href="/login" linkComponent={Link}>
            <strong>{navigation.accountLinkLabel}</strong>
          </TextLink>
        </Text>
      </CardFooter>
    </Card>
  )
}
