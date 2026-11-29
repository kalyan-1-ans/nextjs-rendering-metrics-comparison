'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { getSession } from 'next-auth/react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import type { LoginPage } from '@small-bites/cms-types'
import { SiteLogo } from '@small-bites/ui/brand/site-logo'
import { Card, CardHeader, CardContent, CardFooter } from '@small-bites/ui/content/card'
import { Button } from '@small-bites/ui/forms/button'
import { Form } from '@small-bites/ui/forms/form'
import { TextInput } from '@small-bites/ui/forms/text-input'
import { TextLink } from '@small-bites/ui/navigation/text-link'
import { Heading } from '@small-bites/ui/typography/heading'
import { Text } from '@small-bites/ui/typography/text'
import { login } from '../_lib/login.action'
import { createLoginSchema, type LoginData } from '../_lib/login.schema'

interface LoginFormProps {
  copy: LoginPage['form']
  navigation: LoginPage['navigation']
  siteName: string
}

export function LoginForm({ copy, navigation, siteName }: LoginFormProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(createLoginSchema(copy)),
    defaultValues: { email: 'alice@example.com', password: 'password123' },
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
    shouldFocusError: true,
  })

  async function onSubmit(value: LoginData) {
    try {
      const result = await login(value)
      if (result.success) {
        await getSession()
        startTransition(() => router.replace('/'))
      } else {
        setError('root.server', {
          message:
            result.reason === 'invalid-credentials'
              ? copy.invalidCredentialsMessage
              : copy.errorMessage,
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
          aria-describedby={errors.root?.server ? 'login-error' : undefined}
          onSubmit={handleSubmit(onSubmit)}
        >
          <TextInput
            label={copy.emailLabel}
            id="login-email"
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
            id="login-password"
            invalid={Boolean(errors.password)}
            errorMessage={errors.password?.message}
            type="password"
            autoComplete="current-password"
            placeholder={copy.passwordPlaceholder}
            required
            {...register('password')}
          />
          {errors.root?.server ? (
            <Text id="login-error" role="alert" tone="error">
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
          <TextLink href="/signup" linkComponent={Link}>
            <strong>{navigation.accountLinkLabel}</strong>
          </TextLink>
        </Text>
      </CardFooter>
    </Card>
  )
}
