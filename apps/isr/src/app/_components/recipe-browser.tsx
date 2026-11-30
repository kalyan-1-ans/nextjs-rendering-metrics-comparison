'use client'

import Link from 'next/link'
import { RecipeBrowserFilter } from './recipe-browser-filter'
import { RecipeBrowserFooter } from './recipe-browser-footer'
import { VisuallyHidden } from '@small-bites/ui/accessibility/visually-hidden'
import { RecipeTeaser } from '@small-bites/ui/content/recipe-teaser'
import { RecipeTeaserSkeleton } from '@small-bites/ui/feedback/recipe-teaser-skeleton'
import { StatusMessage } from '@small-bites/ui/feedback/status-message'
import { ContentContainer } from '@small-bites/ui/layout/content-container'
import { Stack } from '@small-bites/ui/layout/stack'
import { Heading } from '@small-bites/ui/typography/heading'
import { Text } from '@small-bites/ui/typography/text'
import { useRecipesQuery } from '@/state/recipe'
import { HomePage } from '@small-bites/cms-types'

type RecipeBrowserProps = {
  copy: HomePage
}

export function RecipeBrowser({ copy }: RecipeBrowserProps) {
  const query = useRecipesQuery()
  const listingCopy = copy.recipeListing

  const countMessage = (
    query.totalDocs === 1 ? listingCopy.countSingularTemplate : listingCopy.countPluralTemplate
  ).replace('{count}', String(query.totalDocs))

  const progressMessage = listingCopy.progressTemplate
    .replace('{shown}', String(query.recipes.length))
    .replace('{total}', String(query.totalDocs))

  const isEmpty = query.recipes.length === 0

  return (
    <ContentContainer width="wide" divider paddingBlock="section">
      <Stack as="section" gap="lg">
        <Stack gap="field">
          <Heading size="title">{listingCopy.heading}</Heading>
          <RecipeBrowserFilter
            copy={copy}
            countMessage={countMessage}
            isLoading={query.isPending}
          />
        </Stack>
        {!isEmpty && (
          <Stack gap="md">
            {query.recipes.map((recipe) => (
              <RecipeTeaser
                id={`recipe-${recipe.slug}`}
                key={recipe.id}
                eyebrow={`${recipe.mealType} · ${recipe.cookingMinutes} min`}
                heading={recipe.title}
                headingAs="h3"
                description={recipe.summary}
                href={`/recipes/${recipe.slug}`}
                linkLabel={listingCopy.readRecipeLabel}
                linkComponent={Link}
              />
            ))}
          </Stack>
        )}
        {isEmpty &&
          (query.isPending ? (
            <Stack gap="md">
              <VisuallyHidden>
                <StatusMessage>{listingCopy.loadingMessage}</StatusMessage>
              </VisuallyHidden>
              <RecipeTeaserSkeleton />
              <RecipeTeaserSkeleton />
            </Stack>
          ) : (
            <Stack divider="top" paddingTop="md" gap="xs">
              <Text tone="muted">{listingCopy.emptyMessage}</Text>
            </Stack>
          ))}
        {!isEmpty && (
          <RecipeBrowserFooter
            progressMessage={progressMessage}
            loadMoreLabel={listingCopy.loadMoreLabel}
            onLoadMore={() => void query.fetchNextPage()}
            hasNextPage={query.hasNextPage}
            isLoading={query.isFetchingNextPage}
          />
        )}
      </Stack>
    </ContentContainer>
  )
}
