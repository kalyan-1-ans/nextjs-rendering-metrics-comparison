import type { Meta, StoryObj } from '@storybook/react-vite'
import { Spinner } from './spinner'
const meta = {
  title: 'Feedback/Spinner',
  component: Spinner,
  args: { 'aria-label': 'Loading' },
  argTypes: { 'aria-label': { control: 'text' } },
  parameters: {
    docs: {
      description: {
        component:
          'A compact loading indicator with status semantics. Use it for an ongoing action and supply an accessible label appropriate to that action.',
      },
    },
    controls: { include: ['aria-label'] },
  },
} satisfies Meta<typeof Spinner>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const CustomLabel: Story = { args: { 'aria-label': 'Loading recipes' } }
