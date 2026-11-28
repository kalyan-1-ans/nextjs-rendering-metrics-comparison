import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { Checkbox } from './checkbox'

const meta = {
  title: 'Forms and Input/Checkbox',
  component: Checkbox,
  args: {
    'aria-label': 'Dairy-free',
    checked: false,
    indeterminate: false,
    disabled: false,
    required: false,
    name: 'dairy-free',
  },
  argTypes: {
    checked: { control: 'boolean' },
    indeterminate: { control: 'boolean' },
    disabled: { control: 'boolean' },
    required: { control: 'boolean' },
    name: { control: 'text' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'An independent yes/no choice with checked, unchecked, and indeterminate appearances. It supports controlled and uncontrolled usage; compose labels and validation messages with FormField.',
      },
    },
    controls: {
      include: ['checked', 'indeterminate', 'disabled', 'required', 'name'],
    },
  },
  render: function Render(args) {
    const [, updateArgs] = useArgs()
    return (
      <Checkbox
        {...args}
        onCheckedChange={(checked) => updateArgs({ checked, indeterminate: false })}
      />
    )
  },
} satisfies Meta<typeof Checkbox>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Checked: Story = { args: { checked: true } }
export const Indeterminate: Story = { args: { indeterminate: true } }
export const Disabled: Story = { args: { disabled: true } }
