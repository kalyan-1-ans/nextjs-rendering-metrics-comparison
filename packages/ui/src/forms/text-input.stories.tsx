import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { TextInput } from './text-input'

const meta = {
  title: 'Forms and Input/TextInput',
  component: TextInput,
  argTypes: {
    value: { control: 'text' },
    defaultValue: { control: 'text' },
    placeholder: { control: 'text' },
    controlSize: { control: 'select', options: ['default', 'lg'] },
    disabled: { control: 'boolean' },
    readOnly: { control: 'boolean' },
    required: { control: 'boolean' },
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'search', 'tel', 'url', 'number'],
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          'This story isolates the control. Field labels and validation examples live in the FormField stories.',
      },
    },
    controls: {
      include: ['value', 'placeholder', 'controlSize', 'disabled', 'readOnly', 'required', 'type'],
    },
  },
  args: {
    'aria-label': 'Email',
    value: '',
    controlSize: 'default',
    disabled: false,
    readOnly: false,
    required: false,
    type: 'email',
    placeholder: 'you@example.com',
  },
  render: function Render(args) {
    const [, updateArgs] = useArgs()
    return (
      <TextInput {...args} onChange={(event) => updateArgs({ value: event.currentTarget.value })} />
    )
  },
} satisfies Meta<typeof TextInput>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Large: Story = { args: { controlSize: 'lg' } }
export const Disabled: Story = { args: { disabled: true } }
export const ReadOnly: Story = { args: { readOnly: true, value: 'Example content' } }

export const Controlled: Story = {}
export const Uncontrolled: Story = {
  args: { value: undefined, defaultValue: 'alex@example.com' },
  parameters: {
    controls: {
      include: [
        'defaultValue',
        'placeholder',
        'controlSize',
        'disabled',
        'readOnly',
        'required',
        'type',
      ],
    },
  },
  render: (args) => <TextInput {...args} key={String(args.defaultValue)} />,
}
