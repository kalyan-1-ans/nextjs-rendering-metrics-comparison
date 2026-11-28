import type { Meta, StoryObj } from '@storybook/react-vite'
import { Spinner } from './spinner'
const meta = {
  title: 'Feedback/Spinner',
  component: Spinner,
  args: { 'aria-label': 'Loading' },
  argTypes: { 'aria-label': { control: 'text' } },
  parameters: { controls: { include: ['aria-label'] } },
} satisfies Meta<typeof Spinner>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const CustomLabel: Story = { args: { 'aria-label': 'Loading recipes' } }
