import type { Meta, StoryObj } from '@storybook/react-vite'
import { Text } from './text'
const meta = {
  title: 'Typography/Text',
  component: Text,
  argTypes: {
    children: { control: 'text' },
    as: { control: 'select', options: ['p', 'span', 'div'] },
    variant: { control: 'select', options: ['body', 'caption', 'eyebrow'] },
    tone: { control: 'select', options: ['default', 'muted', 'accent', 'error'] },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Shared body, caption, and eyebrow typography with semantic color tones. Choose the appropriate HTML element with as; result announcements and field errors are composed by their dedicated components.',
      },
    },
    controls: { include: ['children', 'as', 'variant', 'tone'] },
  },
  args: { children: 'Good food, simply put.', as: 'p', variant: 'body', tone: 'default' },
} satisfies Meta<typeof Text>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Muted: Story = { args: { tone: 'muted' } }
export const Caption: Story = { args: { variant: 'caption' } }
export const Error: Story = {
  args: { variant: 'caption', tone: 'error', children: 'Please enter your name.' },
}
export const Eyebrow: Story = {
  args: { variant: 'eyebrow', tone: 'accent', children: 'Good food. No fuss.' },
}
