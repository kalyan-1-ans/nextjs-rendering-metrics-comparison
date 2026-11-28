import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { ToggleButton } from './toggle-button'

const meta = {
  title: 'Forms and Input/ToggleButton',
  component: ToggleButton,
  args: {
    children: 'Dairy-free',
    pressed: false,
    disabled: false,
    onPressedChange: () => {},
  },
  argTypes: {
    children: { control: 'text' },
    pressed: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'An independent on/off preference displayed as a square-cornered button. It supports pressed or defaultPressed, manages aria-pressed, and keeps its natural width; related choices may be selected together.',
      },
    },
    controls: { include: ['children', 'pressed', 'disabled'] },
  },
  render: function Render(args) {
    const [, updateArgs] = useArgs()
    return <ToggleButton {...args} onPressedChange={(pressed) => updateArgs({ pressed })} />
  },
} satisfies Meta<typeof ToggleButton>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Pressed: Story = { args: { pressed: true } }
export const Disabled: Story = { args: { disabled: true } }
