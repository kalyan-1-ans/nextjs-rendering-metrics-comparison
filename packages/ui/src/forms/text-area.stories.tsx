import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { TextArea } from './text-area'

const meta = {
  title: 'Forms and Input/TextArea',
  component: TextArea,
  argTypes: {
    value: { control: 'text' },
    defaultValue: { control: 'text' },
    placeholder: { control: 'text' },
    controlSize: { control: 'select', options: ['default', 'lg'] },
    disabled: { control: 'boolean' },
    readOnly: { control: 'boolean' },
    required: { control: 'boolean' },
    rows: { control: { type: 'number', min: 1, max: 20, step: 1 } },
  },
  parameters: {
    docs: {
      description: {
        component:
          'This story isolates the control. Field labels and validation examples live in the FormField stories.',
      },
    },
    controls: {
      include: ['value', 'placeholder', 'controlSize', 'disabled', 'readOnly', 'required', 'rows'],
    },
  },
  args: {
    'aria-label': 'Message',
    value: '',
    controlSize: 'default',
    disabled: false,
    readOnly: false,
    required: false,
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
export const Large: Story = { args: { controlSize: 'lg' } }
export const Disabled: Story = { args: { disabled: true } }
export const ReadOnly: Story = { args: { readOnly: true, value: 'Example content' } }

export const Controlled: Story = {}
export const Uncontrolled: Story = {
  args: { value: undefined, defaultValue: 'A message you can edit.' },
  parameters: {
    controls: {
      include: [
        'defaultValue',
        'placeholder',
        'controlSize',
        'disabled',
        'readOnly',
        'required',
        'rows',
      ],
    },
  },
  render: (args) => <TextArea {...args} key={String(args.defaultValue)} />,
}
