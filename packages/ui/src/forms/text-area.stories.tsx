import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { TextArea } from './text-area'

const meta = {
  title: 'Forms and Input/TextArea',
  component: TextArea,
  argTypes: {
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
          'A multiline text control with one standard appearance, native rows and cols, vertical resizing, and controlled or uncontrolled values. Pair it with Label or an accessible name; FormField is optional for field labels and validation.',
      },
    },
    controls: {
      include: ['value', 'placeholder', 'disabled', 'required', 'rows'],
    },
  },
  args: {
    'aria-label': 'Message',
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
