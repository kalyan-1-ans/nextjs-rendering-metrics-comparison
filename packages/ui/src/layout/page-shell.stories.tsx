import type { Meta, StoryObj } from '@storybook/react-vite'
import { PageShell } from './page-shell'
import { SiteHeader } from './site-header'
import { SiteFooter } from './site-footer'
import { HeroBanner } from '../content/hero-banner'

const header = (
  <SiteHeader
    links={[
      { label: 'Home', href: '/' },
      { label: 'About', href: '/about' },
      { label: 'Contact us', href: '/contact' },
    ]}
    currentHref="/"
  />
)
const footer = (
  <SiteFooter tagline="Small bites. Good food, simply put." copyright="A little food blog · 2026" />
)
const hero = (
  <HeroBanner
    eyebrow="GOOD FOOD. NO FUSS."
    heading="A few good things to eat."
    description={
      'Simple recommendations for everyday cravings.\nNothing fancy. Just food worth making.'
    }
  />
)
const meta = {
  title: 'Shared layout/PageShell',
  component: PageShell,
  parameters: {
    docs: {
      description: {
        component:
          'Provides the full-height page structure with header, main content, and footer slots. The main area grows to fill the viewport; each supplied slot owns its own responsive layout.',
      },
    },
    layout: 'fullscreen',
    controls: { include: ['header', 'children', 'footer', 'mainContentId'] },
  },
  args: { header: 'shown', children: 'hero', footer: 'shown', mainContentId: 'main-content' },
  argTypes: {
    header: {
      control: 'select',
      options: ['shown', 'hidden'],
      mapping: { shown: header, hidden: null },
    },
    children: {
      control: 'select',
      options: ['hero', 'short'],
      mapping: { hero, short: 'Good food, simply put.' },
    },
    footer: {
      control: 'select',
      options: ['shown', 'hidden'],
      mapping: { shown: footer, hidden: null },
    },
    mainContentId: { control: 'text' },
  },
  render: ({ mainContentId, header: headerSlot, ...args }) => (
    <PageShell
      {...args}
      mainContentId={mainContentId}
      header={headerSlot ? <SiteHeader {...header.props} mainContentId={mainContentId} /> : null}
    />
  ),
} satisfies Meta<typeof PageShell>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
