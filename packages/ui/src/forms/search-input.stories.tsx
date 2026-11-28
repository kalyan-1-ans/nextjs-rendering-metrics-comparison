import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { SearchInput } from './search-input'

const meta = {
  title: 'Forms and Input/SearchInput',
  component: SearchInput,
  args: {
    value: '',
    onValueChange: () => {},
    'aria-label': 'Search recipes',
    placeholder: 'Search recipes',
    clearLabel: 'Clear search',
    controlSize: 'default',
    disabled: false,
    readOnly: false,
    required: false,
  },
  argTypes: {
    value: { control: 'text' },
    defaultValue: { control: 'text' },
    placeholder: { control: 'text' },
    clearLabel: { control: 'text' },
    controlSize: { control: 'select', options: ['default', 'lg'] },
    disabled: { control: 'boolean' },
    readOnly: { control: 'boolean' },
    required: { control: 'boolean' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'This story isolates the control. Field labels and validation examples live in the FormField stories.',
      },
    },
    controls: {
      include: [
        'value',
        'placeholder',
        'clearLabel',
        'controlSize',
        'disabled',
        'readOnly',
        'required',
      ],
    },
  },
  render: function Render(args) {
    const [, updateArgs] = useArgs()
    return <SearchInput {...args} onValueChange={(value) => updateArgs({ value })} />
  },
} satisfies Meta<typeof SearchInput>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const WithValue: Story = { args: { value: 'tomato' } }
export const Disabled: Story = { args: { value: 'tomato', disabled: true } }
export const ReadOnly: Story = { args: { value: 'tomato', readOnly: true } }
export const Large: Story = { args: { controlSize: 'lg' } }

export const Controlled: Story = {
  render: function Render(args) {
    const [, updateArgs] = useArgs()
    return (
      <SearchInput
        {...args}
        onValueChange={undefined}
        onChange={(event) => updateArgs({ value: event.currentTarget.value })}
      />
    )
  },
}
export const Uncontrolled: Story = {
  args: { value: undefined, defaultValue: 'tomato', onValueChange: undefined },
  parameters: {
    controls: {
      include: [
        'defaultValue',
        'placeholder',
        'controlSize',
        'disabled',
        'readOnly',
        'required',
        'clearLabel',
      ],
    },
  },
  render: (args) => <SearchInput {...args} key={String(args.defaultValue)} />,
}
