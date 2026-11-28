import type { Meta, StoryObj } from '@storybook/react-vite'
import { Divider } from './divider'
const meta = {
  title: 'Content/Divider',
  component: Divider,
  parameters: {
    docs: {
      description: {
        component:
          'A horizontal separator between related sections. It supplies the shared border treatment and does not add layout spacing.',
      },
    },
    controls: { disable: true },
  },
} satisfies Meta<typeof Divider>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
