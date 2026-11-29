'use client'

import Link from 'next/link'
import { RecipeBrowserFilter } from './recipe-browser-filter'
import { RecipeBrowserFooter } from './recipe-browser-footer'
import { RecipeTeaser } from '@small-bites/ui/content/recipe-teaser'
import { StatusMessage } from '@small-bites/ui/feedback/status-message'
import { ContentContainer } from '@small-bites/ui/layout/content-container'
import { Stack } from '@small-bites/ui/layout/stack'
import { Heading } from '@small-bites/ui/typography/heading'
import { Text } from '@small-bites/ui/typography/text'
import type { getHomeContent } from '@small-bites/cms-data'
import { useRecipesQuery } from '@/state/recipe'

type HomeCopy = Awaited<ReturnType<typeof getHomeContent>>

type RecipeBrowserProps = {
  copy: HomeCopy
}

export function RecipeBrowser({ copy }: RecipeBrowserProps) {
  const query = useRecipesQuery()
  const listingCopy = copy.recipeListing
  const countMessage =
    query.isPending || (query.isError && !query.data)
      ? undefined
      : (query.totalDocs === 1
          ? listingCopy.countSingularTemplate
          : listingCopy.countPluralTemplate
        ).replace('{count}', String(query.totalDocs))
  const progressMessage = query.recipes.length
    ? listingCopy.progressTemplate
        .replace('{shown}', String(query.recipes.length))
        .replace('{total}', String(query.totalDocs))
    : undefined

  const emptyMessage = query.isPending
    ? listingCopy.loadingMessage
    : query.isError && !query.data
      ? listingCopy.errorMessage
      : listingCopy.emptyMessage

  return (
    <ContentContainer width="wide" divider paddingBlock="section">
      <Stack as="section" gap="lg">
        <Stack gap="field">
          <Heading size="title">{listingCopy.heading}</Heading>
          <RecipeBrowserFilter copy={copy} countMessage={countMessage} />
        </Stack>
        {query.recipes.length ? (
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
        ) : (
          <Stack divider="top" paddingTop="md" gap="xs">
            {query.isPending || (query.isError && !query.data) ? (
              <StatusMessage>{emptyMessage}</StatusMessage>
            ) : (
              <Text tone="muted">{emptyMessage}</Text>
            )}
          </Stack>
        )}
        {progressMessage ? (
          <RecipeBrowserFooter
            progressMessage={progressMessage}
            loadMoreLabel={listingCopy.loadMoreLabel}
            onLoadMore={() => void query.fetchNextPage()}
            hasNextPage={query.hasNextPage}
          />
        ) : null}
      </Stack>
    </ContentContainer>
  )
}
