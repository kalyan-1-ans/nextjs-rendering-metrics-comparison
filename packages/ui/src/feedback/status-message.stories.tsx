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
export const NoResults: Story = {
  args: { children: 'No recipes found. Try another search or meal.' },
}
export const AwaitingMessage: Story = {
  args: { children: '' },
  parameters: {
    docs: {
      description: {
        story: 'The empty live region remains mounted. Edit children in Controls to add a message.',
      },
    },
  },
}
export const LongMessage: Story = {
  args: {
    children:
      'No recipes match your current meal and dietary preferences. Try changing a filter or searching for another ingredient to find something good to eat.',
  },
}
