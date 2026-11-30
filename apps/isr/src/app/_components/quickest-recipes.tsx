'use client'

import { Component, Suspense, useId, useSyncExternalStore, type ReactNode } from 'react'
import Link from 'next/link'
import type { HomePage } from '@small-bites/cms-types'
import { VisuallyHidden } from '@small-bites/ui/accessibility/visually-hidden'
import {
  RecipeCarousel,
  RecipeCarouselContent,
  RecipeCarouselItem,
  RecipeCarouselNext,
  RecipeCarouselPrevious,
} from '@small-bites/ui/content/recipe-carousel'
import { RecipeCarouselSkeleton } from '@small-bites/ui/feedback/recipe-carousel-skeleton'
import { StatusMessage } from '@small-bites/ui/feedback/status-message'
import { ContentContainer } from '@small-bites/ui/layout/content-container'
import { Stack } from '@small-bites/ui/layout/stack'
import { RecipeTeaserLink } from '@small-bites/ui/navigation/recipe-teaser-link'
import { Heading } from '@small-bites/ui/typography/heading'
import { useQuickestRecipesQuery } from '@/state/recipe'

type QuickestRecipesProps = {
  heading: string
  copy: Pick<
    HomePage['recipeListing'],
    'readRecipeLabel' | 'loadingMessage' | 'emptyMessage' | 'errorMessage'
  >
}

const subscribe = () => () => undefined
const getClientSnapshot = () => true
const getServerSnapshot = () => false

export function QuickestRecipes(props: QuickestRecipesProps) {
  // The same-origin API uses a relative URL, so start its query after hydration.
  const hasHydrated = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot)
  const loading = <QuickestRecipesLoading message={props.copy.loadingMessage} />

  return (
    <ContentContainer width="wide" divider paddingBlock="section">
      <QuickestRecipesErrorBoundary message={props.copy.errorMessage}>
        <Suspense fallback={loading}>
          {hasHydrated ? <QuickestRecipesContent {...props} /> : loading}
        </Suspense>
      </QuickestRecipesErrorBoundary>
    </ContentContainer>
  )
}

function QuickestRecipesLoading({ message }: { message: string }) {
  return (
    <Stack gap="none" aria-busy="true">
      <VisuallyHidden>
        <StatusMessage>{message}</StatusMessage>
      </VisuallyHidden>
      <RecipeCarouselSkeleton />
    </Stack>
  )
}

function QuickestRecipesContent({ heading, copy }: QuickestRecipesProps) {
  const headingId = useId()
  const { data } = useQuickestRecipesQuery()
  const recipes = data.docs

  return (
    <Stack gap="md">
      <Heading id={headingId}>{heading}</Heading>
      {recipes.length === 0 ? (
        <StatusMessage>{copy.emptyMessage}</StatusMessage>
      ) : (
        <RecipeCarousel aria-labelledby={headingId}>
          <RecipeCarouselContent>
            {recipes.map((recipe) => (
              <RecipeCarouselItem key={recipe.id}>
                <RecipeTeaserLink
                  eyebrow={`${recipe.mealType} · ${recipe.cookingMinutes} min`}
                  heading={recipe.title}
                  description={recipe.summary}
                  href={`/recipes/${recipe.slug}`}
                  linkLabel={copy.readRecipeLabel}
                  linkComponent={Link}
                />
              </RecipeCarouselItem>
            ))}
          </RecipeCarouselContent>
          <RecipeCarouselPrevious />
          <RecipeCarouselNext />
        </RecipeCarousel>
      )}
    </Stack>
  )
}

class QuickestRecipesErrorBoundary extends Component<
  { children: ReactNode; message: string },
  { hasError: boolean }
> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    return this.state.hasError ? (
      <StatusMessage>{this.props.message}</StatusMessage>
    ) : (
      this.props.children
    )
  }
}
