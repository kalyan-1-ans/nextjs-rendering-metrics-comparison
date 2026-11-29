import { mobileViewport } from '../../.storybook/viewports'
import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ComponentProps } from 'react'
import { ContentContainer } from './content-container'
import { SiteHeader } from './site-header'
import { SiteLogo } from '../brand/site-logo'
import { action } from 'storybook/actions'
const meta = {
  title: 'Layout/SiteHeader',
  component: SiteHeader,
  parameters: {
    docs: {
      description: {
        component:
          'Combines the brand, optional badge, main navigation, and a keyboard skip link. Shows Log in / Sign up by default, or AccountMenu when isLoggedIn is true and account supplies its props. Below 640px, navigation takes its own full-width row with compact gaps and the account control aligned to the right. On larger screens it sits beside the brand when space allows; currentHref marks the active destination.',
      },
    },
    layout: 'fullscreen',
    controls: {
      include: [
        'links',
        'currentHref',
        'homeHref',
        'brand',
        'badge',
        'navigationLabel',
        'skipLinkLabel',
        'mainContentId',
        'isLoggedIn',
        'loginHref',
        'account',
      ],
    },
  },
  argTypes: {
    links: { control: 'object' },
    currentHref: { control: 'text' },
    homeHref: { control: 'text' },
    brand: {
      control: 'select',
      options: ['default', 'kitchen'],
      mapping: { default: <SiteLogo />, kitchen: <SiteLogo>Small bites kitchen.</SiteLogo> },
    },
    badge: { control: 'text' },
    navigationLabel: { control: 'text' },
    skipLinkLabel: { control: 'text' },
    mainContentId: { control: 'text' },
    isLoggedIn: { control: 'boolean' },
    loginHref: { control: 'text' },
    account: { control: 'object' },
  },
  args: {
    currentHref: '/',
    isLoggedIn: false,
    loginHref: '/login',
    account: {
      initial: 'K',
      'aria-label': 'Account menu for Kalyan',
      onSignOut: action('onSignOut'),
    },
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
  const id = args.mainContentId ?? 'main-content'
  return (
    <>
      <SiteHeader {...args} />
      <ContentContainer as="main" id={id} tabIndex={-1}>
        <div className="py-8">Main content</div>
      </ContentContainer>
    </>
  )
}
export const Default: Story = { render: (args) => <HeaderExample {...args} /> }
export const LoggedIn: Story = { ...Default, args: { isLoggedIn: true } }
export const CustomBrandName: Story = {
  ...Default,
  args: {
    brand: 'kitchen',
  },
}

export const WithBadge: Story = {
  ...Default,
  parameters: {
    docs: {
      description: {
        story: 'The rendering strategy is shown as a prominent accent badge beside the site name.',
      },
    },
  },
  args: {
    badge: 'Incremental Static Rendering',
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
  args: { isLoggedIn: true },
}
