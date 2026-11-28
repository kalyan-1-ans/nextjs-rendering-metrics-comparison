import type { Meta, StoryObj } from '@storybook/react-vite'
import { BrandIcon } from './brand-icon'
const meta = {
  title: 'Brand and icons/BrandIcon',
  component: BrandIcon,
  args: { alt: 'Small Bites', width: 48, height: 48 },
  parameters: {
    docs: {
      description: {
        component:
          'The Small Bites brand symbol, rendered from the shared SVG asset. Supply alt text when it stands alone, or an empty alt beside the wordmark.',
      },
    },
    controls: { include: ['alt', 'width', 'height'] },
  },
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
