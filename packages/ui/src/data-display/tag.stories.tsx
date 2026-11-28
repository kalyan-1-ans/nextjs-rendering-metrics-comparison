import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tag } from './tag'
const meta = {
  title: 'Data display/Tag',
  component: Tag,
  argTypes: {
    children: { control: 'text' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A compact, non-interactive metadata label with subtly rounded corners, a soft background, muted text, and no border. Use it for information such as a dietary category; filtering and selection belong to form controls. Its appearance stays the same across screen sizes.',
      },
    },
    controls: { include: ['children'] },
  },
  args: { children: 'Vegetarian' },
} satisfies Meta<typeof Tag>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
