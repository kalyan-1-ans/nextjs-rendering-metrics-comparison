import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecipeLink } from './recipe-link'

const meta = {
  title: 'Navigation/RecipeLink',
  component: RecipeLink,
  argTypes: {
    title: { control: 'text' },
    metadata: { control: 'text' },
    href: { control: 'text' },
    linkComponent: { control: false, table: { disable: true } },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A recipe navigation row with a serif title and supporting metadata. Use it for recipe suggestions or lists of recipe links in the current tab. The entire row is a link, with a divider between adjacent rows, hover and keyboard-focus feedback, and text that wraps within the available width. Its vertical layout stays the same on smaller screens. Native anchor attributes other than target, events, and refs are forwarded. Supply linkComponent for app-router navigation.',
      },
    },
    controls: { include: ['title', 'metadata', 'href'] },
  },
  args: {
    title: 'Your next weeknight tomato pasta',
    metadata: 'Dinner · 20 min',
    href: '#tomato-pasta',
  },
} satisfies Meta<typeof RecipeLink>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
