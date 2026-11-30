import { mobileViewport } from '../../.storybook/viewports'
import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ComponentProps } from 'react'
import { ContentContainer } from './content-container'
import { SiteHeader } from './site-header'
import { action } from 'storybook/actions'
const meta = {
  title: 'Layout/SiteHeader',
  component: SiteHeader,
  parameters: {
    docs: {
      description: {
        component:
          'Combines the site logo, optional badge, main navigation, and a keyboard skip link. badgeTone defaults to info (blue); highlight uses purple. environmentLabel adds a neutral slate badge beside it; badges wrap together below the logo when space is limited. Use the account slot for app-owned account controls. The built-in control shows a skeleton while isLoadingAuth is true, Log in / Sign up by default, or the account menu when initial and onSignOut are provided. isLoggedIn is retained as an informational auth prop. Below 640px, navigation takes its own full-width row with compact gaps and the account control aligned to the right. On larger screens it sits beside the logo when space allows. currentHref marks the active destination.',
      },
    },
    layout: 'fullscreen',
    controls: {
      include: [
        'links',
        'currentHref',
        'siteName',
        'badge',
        'badgeTone',
        'environmentLabel',
        'isLoggedIn',
        'isLoadingAuth',
        'initial',
      ],
    },
  },
  argTypes: {
    links: { control: 'object' },
    currentHref: { control: 'text' },
    siteName: { control: 'text' },
    badge: { control: 'text' },
    badgeTone: { control: 'select', options: ['info', 'highlight'] },
    environmentLabel: { control: 'text' },
    isLoggedIn: { control: 'boolean' },
    isLoadingAuth: { control: 'boolean' },
    initial: { control: 'text' },
  },
  args: {
    currentHref: '/',
    badgeTone: 'info',
    isLoggedIn: false,
    onSignOut: action('onSignOut'),
    links: [
      { label: 'Home', href: '/' },
      { label: 'About', href: '/about' },
      { label: 'Contact us', href: '/contact' },
    ],
  },
} satisfies Meta<typeof SiteHeader>
export default meta
type Story = StoryObj<typeof meta>
function HeaderExample(args: ComponentProps<typeof SiteHeader>) {
  return (
    <>
      <SiteHeader {...args} />
      <ContentContainer as="main" id="main-content" tabIndex={-1}>
        <div className="py-8">Main content</div>
      </ContentContainer>
    </>
  )
}
export const Default: Story = { render: (args) => <HeaderExample {...args} /> }
export const LoggedIn: Story = { ...Default, args: { isLoggedIn: true, initial: 'K' } }
export const LoginInProgress: Story = { ...Default, args: { isLoadingAuth: true } }

export const WithBadge: Story = {
  ...Default,
  parameters: {
    docs: {
      description: {
        story: 'The rendering strategy is shown as a prominent blue badge beside the site name.',
      },
    },
  },
  args: {
    badge: 'ISR + CSR',
  },
}

export const HighlightedBadge: Story = {
  ...Default,
  args: {
    badge: 'ISR + Streaming',
    badgeTone: 'highlight',
  },
}

export const Production: Story = {
  ...Default,
  args: {
    badge: 'ISR + CSR',
    environmentLabel: 'Production',
  },
}

export const ProductionMobile: Story = {
  ...Production,
  ...mobileViewport,
  args: {
    badge: 'ISR + Streaming',
    badgeTone: 'highlight',
    environmentLabel: 'Production',
  },
}

export const Mobile: Story = {
  ...Default,
  ...mobileViewport,
  parameters: {
    ...mobileViewport.parameters,
    docs: {
      description: {
        story:
          'Navigation has its own full-width row with compact gaps and the login link aligned to the right.',
      },
    },
  },
}

export const LoggedInMobile: Story = {
  ...Mobile,
  args: { isLoggedIn: true, initial: 'K' },
}
