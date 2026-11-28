import { mobileViewport } from '../../.storybook/viewports'
import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ComponentProps } from 'react'
import { ContentContainer } from './content-container'
import { SiteHeader } from './site-header'
import { SiteLogo } from '../brand/site-logo'
const meta = {
  title: 'Shared layout/SiteHeader',
  component: SiteHeader,
  parameters: {
    docs: {
      description: {
        component:
          'Combines the brand, main navigation, and a keyboard skip link. Brand and navigation wrap when space is limited, with smaller outer spacing on mobile; currentHref marks the active destination.',
      },
    },
    layout: 'fullscreen',
    controls: {
      include: [
        'links',
        'currentHref',
        'homeHref',
        'brand',
        'navigationLabel',
        'skipLinkLabel',
        'mainContentId',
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
    navigationLabel: { control: 'text' },
    skipLinkLabel: { control: 'text' },
    mainContentId: { control: 'text' },
  },
  args: {
    currentHref: '/',
    homeHref: '/',
    brand: 'default',
    navigationLabel: 'Main navigation',
    skipLinkLabel: 'Skip to main content',
    mainContentId: 'main-content',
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
  const id = args.mainContentId
  return (
    <>
      <SiteHeader {...args} mainContentId={id} />
      <ContentContainer as="main" id={id} tabIndex={-1} className="py-8">
        Main content
      </ContentContainer>
    </>
  )
}
export const Default: Story = { render: (args) => <HeaderExample {...args} /> }
export const CustomBrandName: Story = {
  ...Default,
  args: {
    brand: 'kitchen',
  },
}

export const Mobile: Story = {
  ...mobileViewport,
  parameters: {
    ...mobileViewport.parameters,
    docs: {
      description: {
        story: 'The brand and navigation wrap into separate rows with smaller mobile spacing.',
      },
    },
  },
}
