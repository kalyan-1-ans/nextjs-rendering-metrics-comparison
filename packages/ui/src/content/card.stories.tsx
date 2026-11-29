import type { Meta, StoryObj } from '@storybook/react-vite'
import { Card, CardHeader, CardContent, CardFooter, type CardProps } from './card'
import { SiteLogo } from '../brand/site-logo'
import { Heading } from '../typography/heading'
import { Text } from '../typography/text'
import { TextLink } from '../navigation/text-link'
import { Form } from '../forms/form'
import { TextInput } from '../forms/text-input'
import { Button } from '../forms/button'
import { Stack } from '../layout/stack'

function AuthCard(args: CardProps, signup = false) {
  const title = signup ? 'Sign up' : 'Log in'
  return (
    <Card {...args}>
      <CardHeader>
        <a href="/" aria-label="Small bites home">
          <SiteLogo />
        </a>
        <Heading as="h2" size="section">
          {title}
        </Heading>
      </CardHeader>
      <CardContent>
        <Form aria-label={title} onSubmit={(event) => event.preventDefault()}>
          {signup ? (
            <TextInput
              label="Name"
              name="name"
              autoComplete="name"
              placeholder="Enter your name"
              required
            />
          ) : null}
          <TextInput
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Enter your email"
            required
          />
          <TextInput
            label="Password"
            name="password"
            type="password"
            autoComplete={signup ? 'new-password' : 'current-password'}
            placeholder="Enter your password"
            required
          />
          <Button type="submit">{title}</Button>
        </Form>
      </CardContent>
      <CardFooter>
        <Text variant="caption" tone="muted">
          {signup ? 'Already have an account? ' : 'Don’t have an account? '}
          <TextLink href={signup ? '/login' : '/signup'}>
            <strong>{signup ? 'Log in' : 'Sign up'}</strong>
          </TextLink>
        </Text>
      </CardFooter>
    </Card>
  )
}

const meta = {
  title: 'Content/Card',
  component: Card,
  subcomponents: { CardHeader, CardContent, CardFooter },
  parameters: {
    docs: {
      description: {
        component:
          'Groups related content on a cream surface with a subtle border and 8px corners. Use CardHeader for centered branding and headings, CardContent for the body, and CardFooter for centered supporting content. Padding grows from 20px to 32px at 640px. Width defaults to full; form caps it at 24rem. Width also accepts { base, sm? }. Native div attributes, events, and refs are forwarded. Form validation and submission stay in the app.',
      },
    },
    controls: { include: ['width', 'children'] },
  },
  argTypes: {
    width: {
      control: {
        type: 'select',
        labels: {
          full: 'Full width',
          form: 'Form width (24rem max)',
          fullToForm: 'Full width → form at 640px',
          formToFull: 'Form → full width at 640px',
        },
      },
      options: ['full', 'form', 'fullToForm', 'formToFull'],
      mapping: {
        full: 'full',
        form: 'form',
        fullToForm: { base: 'full', sm: 'form' },
        formToFull: { base: 'form', sm: 'full' },
      } satisfies Record<string, NonNullable<CardProps['width']>>,
      description: 'Choose a supported width preset. Responsive presets switch at 640px.',
    },
    children: { control: 'text' },
  },
  args: { width: 'full', children: 'A few good things to eat.' },
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Login: Story = {
  args: { width: 'form' },
  parameters: { controls: { include: ['width'] } },
  render: (args) => <Stack align="center">{AuthCard(args)}</Stack>,
}
export const Signup: Story = {
  ...Login,
  render: (args) => <Stack align="center">{AuthCard(args, true)}</Stack>,
}
