import type { Meta, StoryObj } from '@storybook/react-vite'
import { Skeleton } from './skeleton'

const meta = {
  title: 'Feedback/Skeleton',
  component: Skeleton,
  args: { variant: 'text', width: 'full' },
  argTypes: {
    variant: { control: 'select', options: ['text', 'heading'] },
    width: { control: 'select', options: ['full', 'half'] },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A decorative placeholder for content that is loading. Use text or heading height and full or half width to reflect the expected content. It fills its available width proportionally, stays hidden from assistive technology, and pulses only when reduced motion is not requested. Provide a separate accessible loading status in the consuming composition.',
      },
    },
    controls: { include: ['variant', 'width'] },
  },
} satisfies Meta<typeof Skeleton>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Heading: Story = { args: { variant: 'heading' } }
export const HalfWidth: Story = { args: { width: 'half' } }
