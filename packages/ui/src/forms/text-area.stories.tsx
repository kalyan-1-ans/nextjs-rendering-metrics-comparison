import { mobileViewport } from '../../.storybook/viewports'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { TextArea } from './text-area'

const meta = {
  title: 'Forms and Input/TextArea',
  component: TextArea,
  argTypes: {
    value: { control: 'text' },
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
          'A multiline text control with native textarea attributes, resizing, and both controlled and uncontrolled values. Use controlSize="lg" for larger padding and responsive typography, and FormField for labels and errors.',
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

export const Mobile: Story = {
  ...mobileViewport,
  args: { controlSize: 'lg', value: 'A message that uses the larger mobile text size.' },
  parameters: {
    ...mobileViewport.parameters,
    docs: {
      description: {
        story: 'The large textarea uses 16px mobile text, reducing to 14px from 640px.',
      },
    },
  },
}
