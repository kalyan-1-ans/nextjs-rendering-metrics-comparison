import type { RecipeSearchItem } from '../../src/forms/recipe-search'

export const recipeSuggestions = [
  { title: 'Your next weeknight tomato pasta', href: '#tomato-pasta', metadata: 'Dinner · 20 min' },
  { title: 'Roasted tomato soup', href: '#tomato-soup', metadata: 'Lunch · 35 min' },
  { title: 'Tomato and basil toast', href: '#tomato-toast', metadata: 'Brunch · 10 min' },
  { title: 'Crispy halloumi and tomato salad', href: '#tomato-salad', metadata: 'Lunch · 18 min' },
  { title: 'One-pot tomato rice', href: '#tomato-rice', metadata: 'Dinner · 30 min' },
] satisfies RecipeSearchItem[]

export function searchRecipeSuggestions(items: readonly RecipeSearchItem[], query: string) {
  const normalizedQuery = query.trim().toLocaleLowerCase()
  return items.filter((item) =>
    `${item.title} ${item.metadata}`.toLocaleLowerCase().includes(normalizedQuery),
  )
}
