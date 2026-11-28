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
          'A compact, non-interactive label for metadata such as a dietary category. Use children for its text; filtering and selection belong to form controls.',
      },
    },
    controls: { include: ['children'] },
  },
  args: { children: 'Vegetarian' },
} satisfies Meta<typeof Tag>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
