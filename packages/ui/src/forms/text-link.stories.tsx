import type { Meta, StoryObj } from '@storybook/react-vite'
import { TextLink } from './text-link'
const meta = {
  title: 'Forms and Input/TextLink',
  component: TextLink,
  argTypes: {
    children: { control: 'text' },
    href: { control: 'text' },
    target: { control: 'select', options: ['_self', '_blank'] },
    'aria-current': {
      control: 'select',
      options: ['false', 'page', 'step', 'location', 'date', 'time', 'true'],
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A text navigation link with the shared color and underline treatment. Use it for destinations rather than actions, and supply a linkComponent when integrating an app router.',
      },
    },
    controls: { include: ['children', 'href', 'target', 'aria-current'] },
  },
  args: { href: '#recipe', children: 'Read recommendation →' },
} satisfies Meta<typeof TextLink>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const BackLink: Story = {
  args: { href: '/', children: '← Back to all recommendations' },
}
export const Current: Story = { args: { 'aria-current': 'page', children: 'Home' } }
