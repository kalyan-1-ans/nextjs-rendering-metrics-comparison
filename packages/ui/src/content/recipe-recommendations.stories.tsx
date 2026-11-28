import { mobileViewport } from '../../.storybook/viewports'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecipeRecommendations } from './recipe-recommendations'
import { recipeExperienceCopy, recipes } from '../../.storybook/recipe-fixtures'

const meta = {
  title: 'Content/RecipeRecommendations',
  component: RecipeRecommendations,
  args: { copy: recipeExperienceCopy.recommendations, recipes },
  argTypes: {
    copy: { control: 'object' },
    recipes: {
      control: 'object',
      description: 'Edit dietaryTags to explore preference matches and empty results.',
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Suggests a recipe from diet and free-from preferences. Choices wrap on narrow screens, and the surrounding panel uses smaller mobile padding; all content comes from the supplied fixtures or app data.',
      },
    },
    layout: 'fullscreen',
    controls: { include: ['copy', 'recipes'] },
  },
} satisfies Meta<typeof RecipeRecommendations>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Empty: Story = { args: { recipes: [] } }
export const Mobile: Story = {
  ...mobileViewport,
  parameters: {
    ...mobileViewport.parameters,
    docs: {
      description: {
        story: 'Preference choices wrap within the panel, which uses smaller mobile padding.',
      },
    },
  },
}
