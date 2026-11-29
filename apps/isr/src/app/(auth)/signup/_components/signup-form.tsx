'use client'

import Link from 'next/link'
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
import { createSignupSchema } from '../_lib/signup.schema'

interface SignupFormProps {
  copy: SignupPage['form']
  navigation: SignupPage['navigation']
  siteName: string
}

export function SignupForm({ copy, navigation, siteName }: SignupFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(createSignupSchema(copy)),
    defaultValues: { name: '', email: '', password: '' },
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
    shouldFocusError: true,
  })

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
          onSubmit={handleSubmit(() => undefined)}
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
          <Button type="submit">{copy.submitLabel}</Button>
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
