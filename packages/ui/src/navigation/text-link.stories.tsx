import type { Meta, StoryObj } from '@storybook/react-vite'
import { TextLink } from './text-link'
const meta = {
  title: 'Navigation/TextLink',
  component: TextLink,
  argTypes: {
    children: { control: 'text' },
    href: { control: 'text' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A text navigation link that stays in the current tab, inherits surrounding typography, and uses the shared link color with an underline on hover. Native anchor attributes other than target, events, and refs are forwarded. Supply linkComponent when integrating an app router.',
      },
    },
    controls: { include: ['children', 'href'] },
  },
  args: { href: '#recipe', children: 'Read recommendation →' },
} satisfies Meta<typeof TextLink>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
