import type { Meta, StoryObj } from '@storybook/react-vite'
import { mobileViewport } from '../../.storybook/viewports'
import { RecipeCarouselSkeleton } from './recipe-carousel-skeleton'

const meta = {
  title: 'Feedback/RecipeCarouselSkeleton',
  component: RecipeCarouselSkeleton,
  parameters: {
    docs: {
      description: {
        component:
          'A decorative loading placeholder for a recipe carousel, including its heading, cards, and circular controls. Shows one card below 640px, two from 640px, and three from 1024px. Controls sit below the cards on smaller screens and beside them on desktop, matching RecipeCarousel. Hidden from assistive technology with no interactive elements; supply accessible loading text alongside it. The pulse respects reduced-motion preferences. Native div attributes, events, and refs are forwarded.',
      },
    },
    controls: { disable: true },
  },
} satisfies Meta<typeof RecipeCarouselSkeleton>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Mobile: Story = { ...mobileViewport }
