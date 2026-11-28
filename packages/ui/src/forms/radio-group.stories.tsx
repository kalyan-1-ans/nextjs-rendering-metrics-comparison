import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { Radio, RadioGroup } from './radio'

const options = [
  { value: 'any', label: 'Any' },
  { value: 'vegetarian', label: 'Vegetarian' },
  { value: 'vegan', label: 'Vegan (unavailable)', disabled: true },
]
const choices = {
  radios: (
    <>
      {options.map((option) => (
        <Radio
          key={option.value}
          value={option.value}
          disabled={option.disabled}
          aria-label={option.label}
        />
      ))}
    </>
  ),
  buttons: (
    <>
      {options.map((option) => (
        <Radio key={option.value} variant="button" value={option.value} disabled={option.disabled}>
          {option.label}
        </Radio>
      ))}
    </>
  ),
}
const meta = {
  title: 'Forms and Input/RadioGroup',
  component: RadioGroup,
  args: {
    value: 'any',
    name: 'diet-style',
    'aria-label': 'Diet style',
    layout: 'stacked',
    children: 'radios',
    disabled: false,
    required: false,
  },
  argTypes: {
    value: { control: 'text' },
    defaultValue: { control: 'text' },
    name: { control: 'text' },
    layout: { control: 'select', options: ['stacked', 'inline'] },
    children: { control: 'select', options: Object.keys(choices), mapping: choices },
    disabled: { control: 'boolean' },
    required: { control: 'boolean' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'This story isolates RadioGroup and its required Radio children. Field labels and validation examples live in the FormField stories.',
      },
    },
    controls: {
      include: ['value', 'name', 'layout', 'children', 'disabled', 'required'],
    },
  },
  render: function Render(args) {
    const [, updateArgs] = useArgs()
    return <RadioGroup {...args} onValueChange={(value) => updateArgs({ value })} />
  },
} satisfies Meta<typeof RadioGroup<string>>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const InlineButtons: Story = { args: { children: 'buttons', layout: 'inline' } }
export const Disabled: Story = { args: { disabled: true } }

export const Controlled: Story = {}
export const Uncontrolled: Story = {
  args: { value: undefined, defaultValue: 'vegetarian' },
  parameters: {
    controls: { include: ['defaultValue', 'name', 'layout', 'children', 'disabled', 'required'] },
  },
  render: (args) => <RadioGroup {...args} key={args.defaultValue} />,
}
