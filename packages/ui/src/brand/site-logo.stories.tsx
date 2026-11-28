import type { Meta, StoryObj } from '@storybook/react-vite'
import { SiteLogo } from './site-logo'

const meta = {
  title: 'Brand and icons/SiteLogo',
  component: SiteLogo,
  args: { children: 'Small bites.' },
  parameters: { controls: { include: ['children'] } },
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
