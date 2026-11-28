import type { Meta, StoryObj } from '@storybook/react-vite'
import { StatusMessage } from './status-message'

const meta = {
  title: 'Feedback/StatusMessage',
  component: StatusMessage,
  args: { children: '5 recipes found.' },
  argTypes: { children: { control: 'text' } },
  parameters: {
    controls: { include: ['children'] },
    docs: {
      description: {
        component:
          'A polite, atomic live region for result summaries such as recipe counts. Keep it mounted, including when empty, and update its text to announce changes without moving focus.',
      },
    },
  },
} satisfies Meta<typeof StatusMessage>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
