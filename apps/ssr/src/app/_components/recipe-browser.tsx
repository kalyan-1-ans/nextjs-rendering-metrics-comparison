import Link from 'next/link'
import type { HomePage } from '@small-bites/cms-types'
import { getRecipes, type RecipeQueryResult } from '@small-bites/cms-data'
import { RecipeTeaser } from '@small-bites/ui/content/recipe-teaser'
import { RecipeTeaserSkeleton } from '@small-bites/ui/feedback/recipe-teaser-skeleton'
import { StatusMessage } from '@small-bites/ui/feedback/status-message'
import { ContentContainer } from '@small-bites/ui/layout/content-container'
import { Stack } from '@small-bites/ui/layout/stack'
import { Text } from '@small-bites/ui/typography/text'
import { parseRecipeFilters, type SearchParams } from '@/lib/recipe-filters'
import { RecipeBrowserControls } from './recipe-browser-controls'

export function RecipeBrowserLoading() {
  return (
    <ContentContainer width="wide" divider paddingBlock="section">
      <Stack gap="md" aria-busy="true">
        <RecipeTeaserSkeleton />
        <RecipeTeaserSkeleton />
      </Stack>
    </ContentContainer>
  )
}

export async function RecipeBrowser({
  copy,
  searchParams,
  initialRecipes,
}: {
  copy: HomePage
  searchParams: Promise<SearchParams>
  initialRecipes: RecipeQueryResult
}) {
  const filters = parseRecipeFilters(await searchParams)
  const listing = copy.recipeListing
  let pages: RecipeQueryResult[]
  try {
    const first =
      filters.mealType === 'all' && filters.sort === 'newest'
        ? initialRecipes
        : await getRecipes({ ...filters, page: 1, limit: 5 })
    // Keep the same five-recipe pages as ISR, and clamp URL input to real pages.
    const pageCount = Math.min(filters.page, first.totalPages || 1)
    pages = [
      first,
      ...(await Promise.all(
        Array.from({ length: pageCount - 1 }, (_, index) =>
          getRecipes({ ...filters, page: index + 2, limit: 5 }),
        ),
      )),
    ]
  } catch (error) {
    console.error('Unable to load recipes.', error)
    return (
      <ContentContainer width="wide" divider paddingBlock="section">
        <StatusMessage>{listing.errorMessage}</StatusMessage>
      </ContentContainer>
    )
  }

  const recipes = pages.flatMap((page) => page.docs)
  const totalDocs = pages[0].totalDocs
  const hasNextPage = pages[pages.length - 1].hasNextPage

  return (
    <RecipeBrowserControls
      copy={copy}
      filters={{ ...filters, page: pages.length }}
      totalDocs={totalDocs}
      shown={recipes.length}
      hasNextPage={hasNextPage}
    >
      {recipes.length ? (
        <Stack gap="md">
          {recipes.map((recipe) => (
            <RecipeTeaser
              id={`recipe-${recipe.slug}`}
              key={recipe.id}
              eyebrow={`${recipe.mealType} · ${recipe.cookingMinutes} min`}
              heading={recipe.title}
              headingAs="h3"
              description={recipe.summary}
              href={`/recipes/${recipe.slug}`}
              linkLabel={listing.readRecipeLabel}
              linkComponent={Link}
            />
          ))}
        </Stack>
      ) : (
        <Stack divider="top" paddingTop="md" gap="xs">
          <Text tone="muted">{listing.emptyMessage}</Text>
        </Stack>
      )}
    </RecipeBrowserControls>
  )
}
