import type { Meta, StoryObj } from '@storybook/react-vite'
import { Card, CardHeader, CardContent, CardFooter } from '../content/card'
import { SiteLogo } from '../brand/site-logo'
import { Form } from '../forms/form'
import { TextInput } from '../forms/text-input'
import { Button } from '../forms/button'
import { Heading } from '../typography/heading'
import { Text } from '../typography/text'
import { TextLink } from '../navigation/text-link'
import { CenteredPageContent } from './centered-page-content'

const meta = {
  title: 'Layout/CenteredPageContent',
  component: CenteredPageContent,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'A standalone page layout for login, signup, and other focused content. Fills at least the viewport height, centers the content above a centered timestamp row, and scrolls naturally on short screens. Wrapped timestamps remain centered on mobile. Inherits the shared content width and 16px mobile gutters from ContentContainer. Use as="main" outside SiteLayout. Supply the render time; created and updated dates are shown when available.',
      },
    },
    controls: {
      include: ['as', 'width', 'createdAt', 'updatedAt', 'serverRenderedAt', 'timestampLabels'],
    },
  },
  argTypes: {
    as: { control: 'select', options: ['div', 'main', 'section'] },
    width: { control: 'select', options: ['content', 'wide'] },
    createdAt: { control: 'date' },
    updatedAt: { control: 'date' },
    serverRenderedAt: { control: 'date' },
    timestampLabels: {
      control: 'object',
      description: 'Display labels using createdLabel, updatedLabel, and renderedLabel.',
    },
  },
  args: {
    as: 'main',
    createdAt: '2026-11-01T09:05:12Z',
    updatedAt: '2026-11-12T14:06:27Z',
    serverRenderedAt: '2026-11-15T10:25:43Z',
    timestampLabels: {
      createdLabel: 'Created',
      updatedLabel: 'Updated',
      renderedLabel: 'Rendered',
    },
    children: (
      <Card width="form">
        <CardHeader>
          <SiteLogo />
          <Heading as="h1" size="section">
            Log in
          </Heading>
        </CardHeader>
        <CardContent>
          <Form aria-label="Log in" onSubmit={(event) => event.preventDefault()}>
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
              autoComplete="current-password"
              placeholder="Enter your password"
              required
            />
            <Button type="submit">Log in</Button>
          </Form>
        </CardContent>
        <CardFooter>
          <Text variant="caption" tone="muted">
            Don’t have an account?{' '}
            <TextLink href="#signup">
              <strong>Sign up</strong>
            </TextLink>
          </Text>
        </CardFooter>
      </Card>
    ),
  },
  render: ({ createdAt, updatedAt, serverRenderedAt, ...args }) => (
    <CenteredPageContent
      {...args}
      createdAt={createdAt ? new Date(createdAt).toISOString() : undefined}
      updatedAt={updatedAt ? new Date(updatedAt).toISOString() : undefined}
      serverRenderedAt={serverRenderedAt ? new Date(serverRenderedAt).toISOString() : ''}
    />
  ),
} satisfies Meta<typeof CenteredPageContent>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
