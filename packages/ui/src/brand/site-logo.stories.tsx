import type { Meta, StoryObj } from '@storybook/react-vite'
import { SiteLogo } from './site-logo'

const meta = {
  title: 'Brand and icons/SiteLogo',
  component: SiteLogo,
  args: { children: 'Small bites.' },
  parameters: {
    docs: {
      description: {
        component:
          'Combines the brand symbol and wordmark with consistent alignment and spacing. Use children for a different brand name; the surrounding link belongs to the caller.',
      },
    },
    controls: { include: ['children'] },
  },
  argTypes: {
    children: {
      control: 'text',
      description: 'Brand text, which can be supplied by the CMS.',
    },
  },
} satisfies Meta<typeof SiteLogo>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
