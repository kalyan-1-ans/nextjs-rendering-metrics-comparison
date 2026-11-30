import type { HomePage } from '@small-bites/cms-types'
import { getRecipes } from '@small-bites/cms-data'
import type { RecipeSearchItem } from '@small-bites/ui/forms/recipe-search'
import type { SearchParams } from '@/lib/recipe-filters'
import { RecipeSearchControl } from './recipe-search-control'

export async function RecipeSearchContainer({
  copy,
  searchParams,
}: {
  copy: HomePage['search']
  searchParams: Promise<SearchParams>
}) {
  const params = await searchParams
  const query = typeof params.q === 'string' ? params.q.trim() : ''
  let items: RecipeSearchItem[] = []
  let isError = false

  if (query.length >= 2) {
    try {
      const result = await getRecipes({ q: query, limit: 5 })
      items = result.docs.map((recipe) => ({
        title: recipe.title,
        href: `/recipes/${recipe.slug}`,
        metadata: `${recipe.mealType} · ${recipe.cookingMinutes} min`,
      }))
    } catch (error) {
      console.error('Unable to search recipes.', error)
      isError = true
    }
  }

  return <RecipeSearchControl copy={copy} query={query} items={items} isError={isError} />
}
