import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecipeBrowser } from './recipe-browser'
import { recipeExperienceCopy, recipes } from '../../.storybook/recipe-fixtures'

const meta = {
  title: 'Content/RecipeBrowser',
  component: RecipeBrowser,
  args: { home: recipeExperienceCopy, recipes, query: '' },
  argTypes: {
    home: {
      control: 'object',
      description:
        'Listing, meal filter, sorting, and result count copy. Keep {count} in count templates.',
    },
    recipes: { control: 'object' },
    query: { control: 'text' },
  },
  parameters: { layout: 'fullscreen', controls: { include: ['query', 'recipes', 'home'] } },
} satisfies Meta<typeof RecipeBrowser>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const SearchResults: Story = { args: { query: 'tomato' } }
export const NoMatches: Story = { args: { query: 'no matching recipe' } }
export const Empty: Story = { args: { recipes: [] } }
