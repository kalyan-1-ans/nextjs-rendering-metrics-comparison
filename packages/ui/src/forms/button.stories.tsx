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
  parameters: {
    ...variantGallery.parameters,
    viewport: {
      options: {
        mobile: { name: 'Mobile', styles: { width: '390px', height: '844px' } },
      },
    },
  },
  globals: { viewport: { value: 'mobile', isRotated: false } },
}
