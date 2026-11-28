import type { Meta, StoryObj } from '@storybook/react-vite'
import { Skeleton } from './skeleton'

const meta = {
  title: 'Feedback/Skeleton',
  component: Skeleton,
  args: { className: 'h-6 w-64' },
  parameters: {
    docs: {
      description: {
        component:
          'A decorative placeholder for content that is still loading. The surrounding composition supplies its dimensions, and it is hidden from assistive technology.',
      },
    },
    controls: { disable: true },
  },
} satisfies Meta<typeof Skeleton>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
