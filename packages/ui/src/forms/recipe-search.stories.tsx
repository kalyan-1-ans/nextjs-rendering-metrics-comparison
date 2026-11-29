import type { Meta, StoryObj } from '@storybook/react-vite'
import { useEffect } from 'react'
import { action } from 'storybook/actions'
import { useArgs } from 'storybook/preview-api'
import { RecipeSearch } from './recipe-search'
import {
  recipeSuggestions,
  searchRecipeSuggestions,
} from '../../.storybook/fixtures/recipe-suggestions'

const recordSearch = action('search')
const mockSearchDelay = 300

const meta = {
  title: 'Forms and Input/RecipeSearch',
  component: RecipeSearch,
  args: {
    label: 'Search recipes',
    placeholder: 'Search recipes…',
    value: '',
    onValueChange: action('onValueChange'),
    onOpenChange: action('onOpenChange'),
    open: false,
    items: [],
    suggestionsLabel: 'Recipe suggestions',
    formatSuggestionCount: (count) => `${count} ${count === 1 ? 'suggestion' : 'suggestions'}`,
    loading: false,
    loadingMessage: 'Searching recipes…',
    emptyMessage: 'No recipes found',
    emptyDescription: 'Try another ingredient or dish.',
  },
  argTypes: {
    label: { control: 'text' },
    value: { control: 'text', description: 'Required controlled input value.' },
    onValueChange: { control: false, description: 'Required callback that updates value.' },
    onOpenChange: { control: false },
    placeholder: { control: 'text' },
    clearLabel: { control: 'text' },
    items: { control: 'object' },
    suggestionsLabel: { control: 'text' },
    formatSuggestionCount: {
      control: false,
      description: 'Formats the visible summary using the current number of supplied items.',
    },
    open: { control: 'boolean' },
    loading: { control: 'boolean' },
    loadingMessage: { control: 'text' },
    emptyMessage: { control: 'text' },
    emptyDescription: { control: 'text' },
    disabled: { control: 'boolean' },
    required: { control: 'boolean' },
    linkComponent: { control: false, table: { disable: true } },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A controlled recipe search with a cream input background matching its recipe-result panel and a dropdown of RecipeLink navigation rows, a suggestion summary, skeleton loading feedback, and an empty state. Supply value, onValueChange, filtered items, and copy; the component owns FormField composition and all visual states. Arrow keys highlight recipes, Enter follows the highlighted link, and Escape dismisses the panel. Native input attributes, events, and refs are forwarded. The panel always opens below the input, matches its width, and scrolls within the available viewport height. Loading hides stale results and announces its message; skeletons are decorative and respect reduced motion. Use linkComponent for app-router navigation.',
      },
    },
    controls: {
      include: [
        'label',
        'value',
        'placeholder',
        'clearLabel',
        'items',
        'suggestionsLabel',
        'open',
        'loading',
        'loadingMessage',
        'emptyMessage',
        'emptyDescription',
        'disabled',
        'required',
      ],
    },
  },
  render: function Render(args, { parameters }) {
    const [, updateArgs] = useArgs()
    const query = args.value.trim().toLocaleLowerCase()
    const keepLoading = parameters.keepLoading === true

    useEffect(() => {
      const searchQuery = args.value.trim().toLocaleLowerCase()
      if (!searchQuery) {
        updateArgs({ items: [], loading: false, open: false })
        return
      }

      updateArgs({ loading: true })
      const timeout = setTimeout(() => {
        if (keepLoading) {
          recordSearch({ query: searchQuery, status: 'pending' })
          return
        }
        const results = searchRecipeSuggestions(recipeSuggestions, searchQuery)
        recordSearch({ query: searchQuery, count: results.length, results })
        updateArgs({ items: results, loading: false })
      }, mockSearchDelay)
      return () => clearTimeout(timeout)
    }, [args.value, keepLoading, updateArgs])

    return (
      <RecipeSearch
        {...args}
        open={args.open && query.length > 0 && !args.disabled && !args.readOnly}
        onValueChange={(value) => {
          args.onValueChange(value)
          updateArgs({ value, loading: value.trim().length > 0 })
        }}
        onOpenChange={(open) => {
          args.onOpenChange?.(open)
          updateArgs({ open })
        }}
      />
    )
  },
} satisfies Meta<typeof RecipeSearch>

export default meta
type Story = StoryObj<typeof meta>

function searchFor(query: string): NonNullable<Story['play']> {
  return async ({ canvasElement }) => {
    const input = canvasElement.querySelector<HTMLInputElement>('input[type="search"]')!
    if (input.disabled || input.readOnly) {
      return
    }
    input.focus()

    for (let length = 1; length <= query.length; length++) {
      if (!input.isConnected) {
        return
      }
      input.setRangeText(query.slice(0, length), 0, input.value.length, 'end')
      input.dispatchEvent(
        new InputEvent('input', {
          bubbles: true,
          inputType: 'insertText',
          data: query[length - 1],
        }),
      )
      await new Promise((resolve) => setTimeout(resolve, 150))
    }
    await new Promise((resolve) => setTimeout(resolve, mockSearchDelay))
  }
}

export const Default: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Automatically types "tomato" when the story opens, demonstrating a mock search over five local recipes. Continue typing a recipe or meal type to explore other matches. Each query shows a brief loading state before returning results. Actions records value changes, popup changes, and completed searches. Pending searches are cancelled when the query changes or clears. The items Control shows the returned results; the search catalogue is a fixed local fixture.',
      },
    },
  },
  play: searchFor('tomato'),
}
export const Suggestions: Story = { play: searchFor('tomato') }
export const SingleSuggestion: Story = { play: searchFor('pasta') }
export const Loading: Story = {
  parameters: {
    keepLoading: true,
    docs: {
      description: {
        story:
          'Automatically types "pasta" and keeps the mock search pending to show its skeletons.',
      },
    },
  },
  play: searchFor('pasta'),
}
export const Empty: Story = { play: searchFor('quinoa') }
export const Disabled: Story = { args: { disabled: true } }
