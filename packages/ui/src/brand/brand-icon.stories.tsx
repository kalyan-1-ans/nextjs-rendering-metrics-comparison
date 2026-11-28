import type { Meta, StoryObj } from '@storybook/react-vite'
import { BrandIcon } from './brand-icon'
const meta = {
  title: 'Brand and icons/BrandIcon',
  component: BrandIcon,
  args: { alt: 'Small Bites', width: 48, height: 48 },
  parameters: { controls: { include: ['alt', 'width', 'height'] } },
  argTypes: {
    width: { control: { type: 'number', min: 1 } },
    height: { control: { type: 'number', min: 1 } },
    alt: {
      control: 'text',
      description: 'Use an empty string when nearby text already names the brand.',
    },
  },
} satisfies Meta<typeof BrandIcon>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
