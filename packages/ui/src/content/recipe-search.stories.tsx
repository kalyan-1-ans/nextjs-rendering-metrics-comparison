import { mobileViewport } from '../../.storybook/viewports'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { RecipeSearch } from './recipe-search'
import { recipeExperienceCopy } from '../../.storybook/recipe-fixtures'

const meta = {
  title: 'Content/RecipeSearch',
  component: RecipeSearch,
  args: { ...recipeExperienceCopy.search, value: '', onValueChange: () => {} },
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    value: { control: 'text' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A labeled recipe search field aligned to the shared page gutters. The app owns the query and filtering; the field expands to the available width and adapts its gutters on mobile.',
      },
    },
    layout: 'fullscreen',
    controls: { include: ['label', 'placeholder', 'value'] },
  },
  render: function Render(args) {
    const [, updateArgs] = useArgs()
    return <RecipeSearch {...args} onValueChange={(value) => updateArgs({ value })} />
  },
} satisfies Meta<typeof RecipeSearch>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const WithQuery: Story = { args: { value: 'tomato' } }

export const Mobile: Story = {
  ...mobileViewport,
  parameters: {
    ...mobileViewport.parameters,
    docs: {
      description: {
        story:
          'The search field follows the mobile page gutters and fills the available content width.',
      },
    },
  },
}
