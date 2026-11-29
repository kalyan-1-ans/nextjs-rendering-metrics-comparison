import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { TextArea } from './text-area'

const meta = {
  title: 'Forms and Input/TextArea',
  component: TextArea,
  argTypes: {
    label: { control: 'text' },
    invalid: { control: 'boolean' },
    errorMessage: { control: 'text' },
    value: { control: 'text' },
    placeholder: { control: 'text' },
    disabled: { control: 'boolean' },
    required: { control: 'boolean' },
    rows: { control: { type: 'number', min: 1, max: 20, step: 1 } },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A multiline text control with a cream input surface, one standard appearance, native rows and cols, vertical resizing, and controlled or uncontrolled values. Supply label and errorMessage for a complete field; errorMessage implies invalid unless explicitly overridden. Label and error associations are automatic, with no responsive layout changes. Native props and refs target the control. Inside FormField, the parent owns the label and validation.',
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
        'rows',
      ],
    },
  },
  args: {
    label: 'Message',
    value: '',
    placeholder: 'What’s on your mind?',
  },
  render: function Render(args) {
    const [, updateArgs] = useArgs()
    return (
      <TextArea {...args} onChange={(event) => updateArgs({ value: event.currentTarget.value })} />
    )
  },
} satisfies Meta<typeof TextArea>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Disabled: Story = { args: { disabled: true } }
export const Invalid: Story = {
  args: { errorMessage: 'Enter a message before sending.' },
}
