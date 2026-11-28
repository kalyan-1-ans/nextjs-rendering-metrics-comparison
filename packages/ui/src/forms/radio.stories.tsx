import type { Meta, StoryObj } from '@storybook/react-vite'
import { Radio, RadioGroup, type RadioProps } from './radio'

const meta = {
  title: 'Forms and Input/Radio',
  component: Radio,
  args: {
    value: 'any',
    'aria-label': 'Any diet',
    children: 'Any diet',
    variant: 'default',
    disabled: false,
  },
  argTypes: {
    value: { control: 'text' },
    children: { control: 'text' },
    variant: { control: 'select', options: ['default', 'button'] },
    disabled: { control: 'boolean' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'One mutually exclusive choice inside RadioGroup, displayed as a circular control or a labeled button. RadioGroup owns the selection and layout; FormField supplies field labels and validation.',
      },
    },
    controls: {
      include: ['value', 'variant', 'disabled'],
    },
  },
  render: function Render(args, { id, parameters }) {
    return (
      <RadioGroup
        key={`${id}-${args.value}`}
        name={`${id}-diet-style`}
        aria-label="Diet style example"
        defaultValue={parameters.unselected ? '' : args.value}
        layout={args.variant === 'button' ? 'inline' : 'stacked'}
      >
        <Radio {...args} />
        <Radio variant={args.variant} value="other" aria-label="Other">
          {args.variant === 'button' ? 'Other' : undefined}
        </Radio>
      </RadioGroup>
    )
  },
} satisfies Meta<RadioProps>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Button: Story = {
  args: { variant: 'button' },
  parameters: { controls: { include: ['value', 'children', 'variant', 'disabled'] } },
}
export const Disabled: Story = { args: { disabled: true } }
export const Unselected: Story = { parameters: { unselected: true } }
