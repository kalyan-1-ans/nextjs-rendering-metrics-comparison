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
  parameters: { layout: 'fullscreen', controls: { include: ['copy', 'recipes'] } },
} satisfies Meta<typeof RecipeRecommendations>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Empty: Story = { args: { recipes: [] } }
export const Mobile: Story = {
  parameters: {
    viewport: {
      options: {
        mobile: { name: 'Mobile', styles: { width: '390px', height: '844px' } },
      },
    },
  },
  globals: { viewport: { value: 'mobile', isRotated: false } },
}
