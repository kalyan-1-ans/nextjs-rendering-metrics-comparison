import { mobileViewport } from '../../.storybook/viewports'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { RadioGroup } from './radio-group'

const options = [
  { value: 'any', label: 'Everything' },
  { value: 'vegetarian', label: 'Vegetarian' },
  { value: 'dairy-free', label: 'Dairy-free' },
]
const meta = {
  title: 'Forms and Input/RadioGroup',
  component: RadioGroup,
  args: {
    options,
    value: 'any',
    name: 'diet-style',
    size: 'lg',
  },
  argTypes: {
    options: { control: 'object' },
    value: { control: 'text' },
    name: { control: 'text' },
    layout: { control: 'select', options: ['stacked', 'inline'] },
    variant: { control: 'select', options: ['default', 'button'] },
    size: {
      control: 'select',
      options: ['sm', 'lg'],
      description:
        'Small options are 36px tall. Large options keep the standard variant dimensions.',
      table: { defaultValue: { summary: 'lg' } },
    },
    optionWidth: {
      control: 'object',
      description:
        'Width of each option: "content" (default), "full", or { base: "full", sm: "content" }. The sm breakpoint starts at 640px.',
      table: { defaultValue: { summary: 'content' } },
    },
    disabled: { control: 'boolean' },
    required: { control: 'boolean' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A mutually exclusive choice made from labeled options. The default appearance uses bordered rectangles with a circular indicator; the button variant uses pills. Use size="sm" for compact 36px options or size="lg" (default) for 56px rectangles and 44px pills. Size adjusts padding, text, and indicators independently of layout and width. Both use the cream input surface when unselected and size to their content by default. Set optionWidth to "full" to fill each row, or use { base: "full", sm: "content" } for full width below 640px and content width above. Inline layouts wrap as needed. Supports controlled value/onValueChange and uncontrolled defaultValue. Use FormField for visible legends and shared validation.',
      },
    },
    controls: {
      include: [
        'options',
        'value',
        'name',
        'layout',
        'variant',
        'size',
        'optionWidth',
        'disabled',
        'required',
      ],
    },
  },
  render: function Render(args) {
    const [, updateArgs] = useArgs()
    return (
      <RadioGroup
        {...args}
        aria-label="What kind of food do you prefer?"
        onValueChange={(value) => updateArgs({ value })}
      />
    )
  },
} satisfies Meta<typeof RadioGroup<string>>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Button: Story = { args: { variant: 'button', layout: 'inline' } }

const variantGallery: Story = {
  parameters: { controls: { exclude: ['variant'] } },
  render: function Render(args) {
    const [, updateArgs] = useArgs()
    return (
      <ul className="grid gap-6">
        {(['default', 'button'] as const).map((variant) => (
          <li key={variant}>
            <RadioGroup
              {...args}
              variant={variant}
              name={args.name ? `${args.name}-${variant}` : undefined}
              aria-label="What kind of food do you prefer?"
              onValueChange={(value) => updateArgs({ value })}
            />
          </li>
        ))}
      </ul>
    )
  },
}

export const Disabled: Story = { ...variantGallery, args: { disabled: true } }

export const Small: Story = { ...variantGallery, args: { size: 'sm' } }

export const Mobile: Story = {
  ...variantGallery,
  ...mobileViewport,
  args: { layout: 'inline', optionWidth: { base: 'full', sm: 'content' } },
  parameters: {
    ...variantGallery.parameters,
    ...mobileViewport.parameters,
    docs: {
      description: {
        story:
          'Both variants use responsive optionWidth: full width on mobile and content width from 640px.',
      },
    },
  },
}
