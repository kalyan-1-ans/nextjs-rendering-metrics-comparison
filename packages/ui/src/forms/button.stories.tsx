import { mobileViewport } from '../../.storybook/viewports'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './button'
const meta = {
  title: 'Forms and Input/Button',
  component: Button,
  args: {
    children: 'Show more recipes',
    type: 'button',
    variant: 'default',
    disabled: false,
    loading: false,
  },
  parameters: {
    docs: {
      description: {
        component:
          'A text action button with default and outline appearances and built-in loading and disabled states. It fills the available width below 640px and uses its natural width on larger screens.',
      },
    },
    controls: {
      include: ['children', 'variant', 'type', 'disabled', 'loading'],
    },
  },
  argTypes: {
    children: { control: 'text' },
    type: { control: 'select', options: ['button', 'submit', 'reset'] },
    disabled: { control: 'boolean' },
    loading: { control: 'boolean' },
    variant: { control: 'select', options: ['default', 'outline'] },
  },
} satisfies Meta<typeof Button>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Outline: Story = { args: { variant: 'outline' } }

const variantGallery: Story = {
  parameters: { controls: { exclude: ['variant'] } },
  render: (args) => (
    <ul className="grid gap-6 sm:grid-cols-[repeat(2,max-content)]">
      {(['default', 'outline'] as const).map((variant) => (
        <li key={variant}>
          <Button {...args} variant={variant} />
        </li>
      ))}
    </ul>
  ),
}

export const Loading: Story = {
  ...variantGallery,
  args: { loading: true, children: 'Loading recipes' },
}
export const Disabled: Story = { ...variantGallery, args: { disabled: true } }

export const Mobile: Story = {
  ...variantGallery,
  ...mobileViewport,
  parameters: {
    ...variantGallery.parameters,
    ...mobileViewport.parameters,
    docs: { description: { story: 'Both button appearances fill the mobile content width.' } },
  },
}
