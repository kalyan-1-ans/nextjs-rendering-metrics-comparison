import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecipeTeaserLink } from './recipe-teaser-link'

const meta = {
  title: 'Navigation/RecipeTeaserLink',
  component: RecipeTeaserLink,
  decorators: [
    (Story) => (
      <div className="max-w-72">
        <Story />
      </div>
    ),
  ],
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
          'A bordered recipe card whose entire surface is one link. Use it in recipe carousels or collections. The eyebrow, serif heading, summary, optional metadata, and decorative arrow CTA share one keyboard focus target. Metadata is caller-authored text, such as "128 saves". The card fills its available height, keeps its metadata and CTA at the bottom, and wraps text at every width without changing layout. headingAs defaults to h3. Native anchor attributes other than target, events, and refs are forwarded; supply linkComponent for app-router navigation. A trailing arrow in linkLabel is replaced by the decorative arrow.',
      },
    },
    controls: {
      include: ['eyebrow', 'heading', 'headingAs', 'description', 'metadata', 'href', 'linkLabel'],
    },
  },
  args: {
    eyebrow: 'Dinner · 20 min',
    heading: 'Tomato pasta',
    headingAs: 'h3',
    description: 'A comforting tomato sauce for an easy weeknight dinner.',
    metadata: '128 saves',
    href: '#tomato-pasta',
    linkLabel: 'View recipe',
  },
} satisfies Meta<typeof RecipeTeaserLink>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithoutMetadata: Story = { args: { metadata: undefined } }
export const LongContent: Story = {
  args: {
    heading: 'Crispy chickpea sandwich with lemony yogurt and crunchy cucumber',
    description:
      'A generous lunch with warm spices, crisp vegetables, and a creamy dressing.\nServe with your favourite seasonal salad.',
  },
}
