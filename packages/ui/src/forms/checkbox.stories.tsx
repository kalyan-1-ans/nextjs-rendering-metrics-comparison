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
    defaultChecked: { control: 'boolean' },
    indeterminate: { control: 'boolean' },
    disabled: { control: 'boolean' },
    required: { control: 'boolean' },
    name: { control: 'text' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'This story isolates the control. Field labels and validation examples live in the FormField stories.',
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
export const DisabledChecked: Story = { args: { disabled: true, checked: true } }

export const Controlled: Story = {}
export const Uncontrolled: Story = {
  args: { checked: undefined, defaultChecked: true },
  parameters: {
    controls: { include: ['defaultChecked', 'indeterminate', 'disabled', 'required', 'name'] },
  },
  render: (args) => <Checkbox {...args} key={String(args.defaultChecked)} />,
}
