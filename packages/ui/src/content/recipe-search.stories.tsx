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
  parameters: { layout: 'fullscreen', controls: { include: ['label', 'placeholder', 'value'] } },
  render: function Render(args) {
    const [, updateArgs] = useArgs()
    return <RecipeSearch {...args} onValueChange={(value) => updateArgs({ value })} />
  },
} satisfies Meta<typeof RecipeSearch>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const WithQuery: Story = { args: { value: 'tomato' } }
