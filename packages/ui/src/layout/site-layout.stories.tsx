import type { Meta, StoryObj } from '@storybook/react-vite'
import { SiteLayout } from './site-layout'
import { HeroBanner } from '../content/hero-banner'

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
  title: 'Layout/SiteLayout',
  component: SiteLayout,
  parameters: {
    docs: {
      description: {
        component:
          'Provides the full-height site layout with a built-in branded header, navigation, skip link, and footer. Supply site content as data and page content as children. The main area fills the remaining viewport; navigation wraps on narrow screens and footer content stacks below 640px.',
      },
    },
    layout: 'fullscreen',
    controls: {
      include: [
        'siteName',
        'links',
        'currentHref',
        'navigationLabel',
        'tagline',
        'copyright',
        'children',
        'mainContentId',
      ],
    },
  },
  args: {
    siteName: 'Small bites.',
    links: [
      { label: 'Home', href: '/' },
      { label: 'About', href: '/about' },
      { label: 'Contact us', href: '/contact' },
    ],
    currentHref: '/',
    mainContentId: 'main-content',
    tagline: 'Small bites. Good food, simply put.',
    copyright: 'A little food blog · 2026',
    children: 'hero',
  },
  argTypes: {
    siteName: { control: 'text' },
    links: { control: 'object' },
    currentHref: { control: 'text' },
    navigationLabel: { control: 'text' },
    tagline: { control: 'text' },
    copyright: { control: 'text' },
    children: {
      control: 'select',
      options: ['hero', 'short'],
      mapping: { hero, short: 'Good food, simply put.' },
    },
    mainContentId: { control: 'text', type: 'string' },
  },
} satisfies Meta<typeof SiteLayout>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
