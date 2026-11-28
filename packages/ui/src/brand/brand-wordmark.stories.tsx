import type { Meta, StoryObj } from '@storybook/react-vite'
import { BrandWordmark } from './brand-wordmark'
const meta = {
  title: 'Brand and icons/BrandWordmark',
  component: BrandWordmark,
  args: { children: 'Small bites.' },
  parameters: {
    docs: {
      description: {
        component:
          'The typographic Small Bites brand name. Pass children to replace the default wording while retaining its typography.',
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
} satisfies Meta<typeof BrandWordmark>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
