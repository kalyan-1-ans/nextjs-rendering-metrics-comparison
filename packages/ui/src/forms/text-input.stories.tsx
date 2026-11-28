import { mobileViewport } from '../../.storybook/viewports'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { TextInput } from './text-input'

const meta = {
  title: 'Forms and Input/TextInput',
  component: TextInput,
  argTypes: {
    value: { control: 'text' },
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
          'A single-line input with native attributes, refs, and both controlled and uncontrolled values. Use controlSize="lg" for a larger mobile touch target; native numeric size remains available, and labels and errors belong to FormField.',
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

export const Mobile: Story = {
  ...mobileViewport,
  args: { controlSize: 'lg' },
  parameters: {
    ...mobileViewport.parameters,
    docs: {
      description: {
        story:
          'The large input is 52px tall with 16px text on mobile, compared with 48px and 14px from 640px.',
      },
    },
  },
}
