import type { Meta, StoryObj } from '@storybook/react-vite'
import { SearchIcon, XIcon, ArrowRightIcon } from 'lucide-react'
import { IconButton, type IconButtonProps } from './icon-button'

const icons = {
  search: <SearchIcon aria-hidden="true" />,
  close: <XIcon aria-hidden="true" />,
  arrow: <ArrowRightIcon aria-hidden="true" />,
}

type IconButtonStoryArgs = Omit<IconButtonProps, 'children'> & { children: keyof typeof icons }

function IconButtonExample({ children, ...args }: IconButtonStoryArgs) {
  return <IconButton {...args}>{icons[children]}</IconButton>
}

const meta = {
  title: 'Forms and Input/IconButton',
  component: IconButton,
  args: {
    'aria-label': 'Search recipes',
    children: 'search',
    variant: 'default',
    disabled: false,
    loading: false,
  },
  parameters: {
    docs: {
      description: {
        component:
          'An action button containing an icon, with default and ghost appearances and a fixed 44px touch target. Supply an accessible name; loading replaces the icon with a spinner.',
      },
    },
    controls: {
      include: ['children', 'aria-label', 'variant', 'disabled', 'loading'],
    },
  },
  argTypes: {
    children: {
      control: 'select',
      options: Object.keys(icons),
      description: 'Icon rendered as the button’s children.',
    },
    'aria-label': { control: 'text' },
    disabled: { control: 'boolean' },
    loading: { control: 'boolean' },
    variant: { control: 'select', options: ['default', 'ghost'] },
  },
  render: (args) => <IconButtonExample {...args} />,
} satisfies Meta<IconButtonStoryArgs>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Ghost: Story = { args: { variant: 'ghost' } }

const variantGallery: Story = {
  parameters: { controls: { exclude: ['variant'] } },
  render: (args) => (
    <ul className="flex flex-wrap gap-6">
      {(['default', 'ghost'] as const).map((variant) => (
        <li key={variant}>
          <IconButtonExample {...args} variant={variant} />
        </li>
      ))}
    </ul>
  ),
}
export const Loading: Story = { ...variantGallery, args: { loading: true } }
export const Disabled: Story = { ...variantGallery, args: { disabled: true } }
