import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  SelectGroup,
  SelectLabel,
  type SelectProps,
} from './select'

type SelectStoryArgs = Pick<
  SelectProps<string>,
  'value' | 'defaultValue' | 'onValueChange' | 'disabled' | 'required' | 'name'
> & {
  items: { value: string; label: string; disabled?: boolean }[]
}
function SelectExample({ args, small = false }: { args: SelectStoryArgs; small?: boolean }) {
  const size = small ? 'sm' : 'default'
  return (
    <Select<string> {...args}>
      <SelectTrigger size={size} aria-label="Sort recipes">
        <SelectValue placeholder="Choose an order" />
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false}>
        <SelectGroup>
          <SelectLabel>Recipe order</SelectLabel>
          {args.items.map((item) => (
            <SelectItem key={item.value} value={item.value} disabled={item.disabled}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

const meta = {
  title: 'Forms and Input/Select',
  component: Select,
  args: {
    value: 'newest',
    disabled: false,
    required: false,
    name: 'sort',
    items: [
      { value: 'newest', label: 'Newest first' },
      { value: 'quickest', label: 'Quickest first' },
      { value: 'oldest', label: 'Oldest first', disabled: true },
    ],
  },
  argTypes: {
    value: { control: 'select', options: [null, 'newest', 'quickest', 'oldest'] },
    defaultValue: { control: 'select', options: [null, 'newest', 'quickest', 'oldest'] },
    disabled: { control: 'boolean' },
    required: { control: 'boolean' },
    name: { control: 'text' },
    items: {
      control: 'object',
      description: 'Select items used by the root label mapping and popup.',
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Controls belong to Select.Root. Trigger size, value placeholder, and popup layout are fixed fixtures. Field labels and validation examples live in the FormField stories.',
      },
    },
    controls: { include: ['value', 'disabled', 'required', 'name', 'items'] },
  },
  render: function Render(args, { parameters }) {
    const [, updateArgs] = useArgs()
    return (
      <SelectExample
        args={{ ...args, onValueChange: (value) => updateArgs({ value }) }}
        small={parameters.smallTrigger === true}
      />
    )
  },
} satisfies Meta<SelectStoryArgs>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Disabled: Story = { args: { disabled: true } }
export const Small: Story = { parameters: { smallTrigger: true } }
export const Placeholder: Story = { args: { value: null } }

export const Controlled: Story = {}
export const Uncontrolled: Story = {
  args: { value: undefined, defaultValue: 'quickest' },
  parameters: { controls: { include: ['defaultValue', 'disabled', 'required', 'name', 'items'] } },
  render: (args, { parameters }) => (
    <SelectExample args={args} key={args.defaultValue} small={parameters.smallTrigger === true} />
  ),
}
