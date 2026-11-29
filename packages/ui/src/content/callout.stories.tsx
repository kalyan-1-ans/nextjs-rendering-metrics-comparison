import type { Meta, StoryObj } from '@storybook/react-vite'
import { Callout } from './callout'

const meta = {
  title: 'Content/Callout',
  component: Callout,
  argTypes: {
    heading: { control: 'text' },
    children: { control: 'text' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Highlights a short tip or related note in a full-width, softly tinted panel. Its small heading and supporting text use the shared accent and prose colors.',
      },
    },
    controls: { include: ['heading', 'children'] },
  },
  args: {
    heading: 'One small tip',
    children:
      'Finish with torn basil and plenty of Parmesan. A little chili is always a good idea.',
  },
} satisfies Meta<typeof Callout>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
