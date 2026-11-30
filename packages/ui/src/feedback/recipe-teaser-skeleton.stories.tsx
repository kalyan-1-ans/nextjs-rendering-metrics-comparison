import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecipeTeaserSkeleton } from './recipe-teaser-skeleton'

const meta = {
  title: 'Feedback/RecipeTeaserSkeleton',
  component: RecipeTeaserSkeleton,
  parameters: {
    docs: {
      description: {
        component:
          'Shows one decorative recipe teaser placeholder beneath a top divider while a recipe loads. It fills the available width and keeps the same vertical layout on smaller screens. The pulse respects reduced-motion preferences. Place accessible loading text alongside it; the placeholder is hidden from assistive technology. Native div attributes, events, and refs are forwarded.',
      },
    },
    controls: { disable: true },
  },
} satisfies Meta<typeof RecipeTeaserSkeleton>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
