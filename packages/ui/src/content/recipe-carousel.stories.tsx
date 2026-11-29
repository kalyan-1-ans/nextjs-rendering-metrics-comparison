import type { Meta, StoryObj } from '@storybook/react-vite'
import { mobileViewport } from '../../.storybook/viewports'
import { RecipeTeaserLink, type RecipeTeaserLinkProps } from '../navigation/recipe-teaser-link'
import { Heading } from '../typography/heading'
import {
  RecipeCarousel,
  RecipeCarouselContent,
  RecipeCarouselItem,
  RecipeCarouselNext,
  RecipeCarouselPrevious,
  type RecipeCarouselProps,
} from './recipe-carousel'

const recipes: RecipeTeaserLinkProps[] = [
  {
    eyebrow: 'Dinner · 20 min',
    heading: 'Tomato pasta',
    description: 'A comforting tomato sauce for an easy weeknight dinner.',
    metadata: '128 saves',
    href: '#tomato-pasta',
    linkLabel: 'View recipe',
  },
  {
    eyebrow: 'Lunch · 15 min',
    heading: 'Crispy chickpea sandwich',
    description: 'Crispy chickpeas meet lemony yogurt and crunchy cucumber.',
    metadata: '112 saves',
    href: '#chickpea-sandwich',
    linkLabel: 'View recipe',
  },
  {
    eyebrow: 'Dinner · 30 min',
    heading: 'Spiced lentil soup',
    description: 'A simple and delicious meal for busy days.',
    metadata: '96 saves',
    href: '#lentil-soup',
    linkLabel: 'View recipe',
  },
  {
    eyebrow: 'Lunch · 10 min',
    heading: 'Herby avocado toast',
    description: 'Fresh herbs and creamy avocado on crunchy sourdough.',
    metadata: '84 saves',
    href: '#avocado-toast',
    linkLabel: 'View recipe',
  },
  {
    eyebrow: 'Dinner · 25 min',
    heading: 'Roasted vegetable couscous',
    description: 'Colourful vegetables with fluffy couscous and a bright lemon dressing.',
    metadata: '72 saves',
    href: '#vegetable-couscous',
    linkLabel: 'View recipe',
  },
]

function CarouselExample({
  items = recipes,
  ...args
}: RecipeCarouselProps & { items?: RecipeTeaserLinkProps[] }) {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6">
      <Heading>Reader favourites</Heading>
      <RecipeCarousel {...args}>
        <RecipeCarouselContent>
          {items.map((recipe) => (
            <RecipeCarouselItem key={recipe.href}>
              <RecipeTeaserLink {...recipe} />
            </RecipeCarouselItem>
          ))}
        </RecipeCarouselContent>
        <RecipeCarouselPrevious />
        <RecipeCarouselNext />
      </RecipeCarousel>
    </div>
  )
}

const meta = {
  title: 'Content/RecipeCarousel',
  component: RecipeCarousel,
  subcomponents: {
    RecipeCarouselContent,
    RecipeCarouselItem,
    RecipeCarouselPrevious,
    RecipeCarouselNext,
  },
  parameters: {
    docs: {
      description: {
        component:
          'A bounded recipe carousel adapted from shadcn/ui Base and powered by Embla. Compose RecipeCarouselContent with direct RecipeCarouselItem children containing RecipeTeaserLink, followed by RecipeCarouselPrevious and RecipeCarouselNext. One card is shown below 640px, two from 640px, and three from 1024px, with 16px gaps. Circular controls move below the cards on smaller screens and beside them on desktop. Arrows advance one card and disable at the ends; swipe, left/right keys, and keyboard focus navigation are supported. Scrolling respects reduced-motion preferences. Supply aria-label or aria-labelledby for the carousel name. Slide position labels are automatic and can be overridden with aria-label on an item. Native attributes, events, and refs are forwarded by each part. Section headings and recipe copy belong to the caller; carousel options remain internal.',
      },
    },
    controls: { include: ['aria-label'] },
  },
  argTypes: {
    'aria-label': { control: 'text' },
  },
  args: { 'aria-label': 'Reader favourites' },
  render: (args) => <CarouselExample {...args} />,
} satisfies Meta<typeof RecipeCarousel>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const FewItems: Story = {
  render: (args) => <CarouselExample {...args} items={recipes.slice(0, 2)} />,
}
export const WithoutMetadata: Story = {
  render: (args) => (
    <CarouselExample
      {...args}
      items={recipes.map((recipe) => ({ ...recipe, metadata: undefined }))}
    />
  ),
}
export const Mobile: Story = { ...mobileViewport }
