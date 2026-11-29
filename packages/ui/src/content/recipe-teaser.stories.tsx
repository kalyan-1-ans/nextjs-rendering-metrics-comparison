import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecipeTeaser } from './recipe-teaser'

const meta = {
  title: 'Content/RecipeTeaser',
  component: RecipeTeaser,
  argTypes: {
    eyebrow: { control: 'text' },
    heading: { control: 'text' },
    headingAs: { control: 'select', options: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] },
    description: { control: 'text' },
    metadata: { control: 'text' },
    href: { control: 'text' },
    linkLabel: { control: 'text' },
    linkComponent: { control: false, table: { disable: true } },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Previews a recipe with an eyebrow, heading, summary, optional metadata, and arrow link beneath a top divider. Use it for a featured recipe or recommendation. Metadata is caller-authored display text, such as "128 saves". Content wraps within the available width, with a readable summary measure and preserved line breaks; the vertical layout stays the same on smaller screens. headingAs defaults to h2 and changes semantics independently of appearance. Supply linkComponent for app-router navigation. A trailing arrow in linkLabel is replaced by the decorative arrow. Native article attributes, events, and refs are forwarded.',
      },
    },
    controls: {
      include: ['eyebrow', 'heading', 'headingAs', 'description', 'metadata', 'href', 'linkLabel'],
    },
  },
  args: {
    eyebrow: 'Dinner · 20 min',
    heading: 'Your next weeknight tomato pasta',
    headingAs: 'h2',
    description:
      'A handful of ingredients, a little patience, and a sauce that tastes like you spent all afternoon on it.',
    href: '#recipe',
    linkLabel: 'Read recommendation',
  },
} satisfies Meta<typeof RecipeTeaser>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const WithMetadata: Story = { args: { metadata: '128 saves' } }
