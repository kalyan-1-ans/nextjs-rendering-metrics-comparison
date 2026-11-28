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
    defaultPressed: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  parameters: { controls: { include: ['children', 'pressed', 'disabled'] } },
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
export const DisabledPressed: Story = { args: { pressed: true, disabled: true } }

export const Controlled: Story = {}
export const Uncontrolled: Story = {
  args: { pressed: undefined, onPressedChange: undefined, defaultPressed: true },
  parameters: { controls: { include: ['children', 'defaultPressed', 'disabled'] } },
  render: (args) => <ToggleButton {...args} key={String(args.defaultPressed)} />,
}
