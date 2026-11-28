import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { SearchInput } from './search-input'

const meta = {
  title: 'Forms and Input/SearchInput',
  component: SearchInput,
  args: {
    value: '',
    'aria-label': 'Search recipes',
    placeholder: 'Search recipes',
  },
  argTypes: {
    value: { control: 'text' },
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
          'A search input with a decorative search icon and a clear action that restores input focus. It supports native attributes and both value modes; controlSize="lg" adjusts its height and typography across mobile and desktop.',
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
