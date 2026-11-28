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
    disabled: { control: 'boolean' },
    required: { control: 'boolean' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A search input with one fixed 44px height, a decorative search icon, and a clear action that restores input focus. It supports native attributes and controlled value/onChange or onValueChange, plus uncontrolled defaultValue. Pair it with Label or an accessible name; FormField is optional for validation.',
      },
    },
    controls: {
      include: ['value', 'placeholder', 'clearLabel', 'disabled', 'required'],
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
export const Disabled: Story = { args: { value: 'tomato', disabled: true } }
