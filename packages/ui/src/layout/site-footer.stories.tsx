import type { Meta, StoryObj } from '@storybook/react-vite'
import { SiteFooter } from './site-footer'
const meta = {
  title: 'Shared layout/SiteFooter',
  component: SiteFooter,
  parameters: {
    layout: 'fullscreen',
    controls: { include: ['tagline', 'copyright', 'links', 'navigationLabel'] },
  },
  argTypes: {
    tagline: { control: 'text' },
    copyright: { control: 'text' },
    links: { control: 'object' },
    navigationLabel: { control: 'text' },
  },
  args: {
    links: [],
    navigationLabel: 'Footer navigation',
    tagline: 'Small bites. Good food, simply put.',
    copyright: 'A little food blog · 2026',
  },
} satisfies Meta<typeof SiteFooter>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const WithLinks: Story = {
  args: {
    links: [
      { label: 'About', href: '/about' },
      { label: 'Contact us', href: '/contact' },
    ],
  },
}
