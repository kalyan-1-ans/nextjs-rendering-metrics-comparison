import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { Checkbox } from './checkbox'

const meta = {
  title: 'Forms and Input/Checkbox',
  component: Checkbox,
  args: {
    children: 'Dairy-free',
    checked: false,
    name: 'dairy-free',
  },
  argTypes: {
    children: { control: 'text' },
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
          'An independent yes/no choice with checked, unchecked, and indeterminate appearances and a cream input surface when unchecked. Pass children for a visible label beside the checkbox, or supply an accessible name when using the control alone. Long labels wrap beside the control. Supports controlled checked/onCheckedChange and uncontrolled defaultChecked. FormField is optional and supplies shared validation when needed.',
      },
    },
    controls: {
      include: ['children', 'checked', 'indeterminate', 'disabled', 'required', 'name'],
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
