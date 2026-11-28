import type { Meta, StoryObj } from '@storybook/react-vite'
import { VisuallyHidden } from './visually-hidden'
const meta = {
  title: 'Accessibility/VisuallyHidden',
  component: VisuallyHidden,
  argTypes: {
    children: { control: 'text' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Keeps supporting text available to screen readers while hiding it visually. Use it for additional context that should not change the visible layout.',
      },
    },
    controls: { include: ['children'] },
  },
  args: { children: 'Additional screen-reader context' },
} satisfies Meta<typeof VisuallyHidden>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {
  render: (args) => (
    <p>
      Visible content.
      <VisuallyHidden {...args} />
    </p>
  ),
}
