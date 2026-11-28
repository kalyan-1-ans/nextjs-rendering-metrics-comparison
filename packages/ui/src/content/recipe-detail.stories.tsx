import { mobileViewport } from '../../.storybook/viewports'
import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ComponentProps } from 'react'
import { RecipeDetail } from './recipe-detail'
import { detailRecipe, recipeDetailCopy, recipes } from '../../.storybook/recipe-fixtures'

function StoryLink({ children, ...props }: ComponentProps<'a'> & { href: string }) {
  return <a {...props}>{children}</a>
}
const meta = {
  title: 'Content/RecipeDetail',
  component: RecipeDetail,
  args: {
    recipe: detailRecipe,
    recommendation: recipes[1],
    copy: recipeDetailCopy,
    timestampLabels: { created: 'Created', updated: 'Updated', rendered: 'Rendered' },
    renderedAt: '2026-11-25T05:00:00Z',
    linkComponent: StoryLink,
  },
  argTypes: {
    recipe: {
      control: 'object',
      description:
        'Recipe content, meal type, cooking time, ingredients, instructions, and optional tip.',
    },
    recommendation: { control: 'object' },
    copy: { control: 'object' },
    timestampLabels: { control: 'object' },
    renderedAt: { control: 'text', description: 'ISO date string.' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A complete recipe view with ingredients, instructions, optional tip, recommendations, and timestamps. It uses the shared page gutters, typography, and spacing at mobile and desktop widths.',
      },
    },
    layout: 'fullscreen',
    controls: { include: ['recipe', 'recommendation', 'copy', 'timestampLabels', 'renderedAt'] },
  },
} satisfies Meta<typeof RecipeDetail>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const WithoutTip: Story = { args: { recipe: { ...detailRecipe, tip: null } } }
export const WithoutRecommendation: Story = { args: { recommendation: undefined } }

export const Mobile: Story = {
  ...mobileViewport,
  parameters: {
    ...mobileViewport.parameters,
    docs: {
      description: {
        story:
          'Recipe sections use mobile gutters, typography, and spacing throughout the composed page.',
      },
    },
  },
}
