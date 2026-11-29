import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { TextInput } from './text-input'

const meta = {
  title: 'Forms and Input/TextInput',
  component: TextInput,
  argTypes: {
    label: { control: 'text' },
    invalid: { control: 'boolean' },
    errorMessage: { control: 'text' },
    value: { control: 'text' },
    placeholder: { control: 'text' },
    disabled: { control: 'boolean' },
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
          'A single-line input with a cream background matching recipe-result panels, one fixed 44px height, native attributes, refs, and controlled or uncontrolled values. Native numeric size remains supported. Supply label and errorMessage for a complete field; errorMessage implies invalid unless explicitly overridden. Label and error associations are automatic, with no responsive layout changes. Native props and refs target the control. Inside FormField, the parent owns the label and validation.',
      },
    },
    controls: {
      include: [
        'label',
        'invalid',
        'errorMessage',
        'value',
        'placeholder',
        'disabled',
        'required',
        'type',
      ],
    },
  },
  args: {
    label: 'Email',
    value: '',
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
export const Disabled: Story = { args: { disabled: true } }
export const Invalid: Story = {
  args: { errorMessage: 'Enter a valid email address.' },
}
