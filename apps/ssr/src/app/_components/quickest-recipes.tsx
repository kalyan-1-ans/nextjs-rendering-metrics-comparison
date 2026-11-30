import Link from 'next/link'
import { Suspense } from 'react'
import { connection } from 'next/server'
import type { HomePage } from '@small-bites/cms-types'
import { getRecipes, type RecipeQueryResult } from '@small-bites/cms-data'
import {
  RecipeCarousel,
  RecipeCarouselContent,
  RecipeCarouselItem,
  RecipeCarouselNext,
  RecipeCarouselPrevious,
} from '@small-bites/ui/content/recipe-carousel'
import { StatusMessage } from '@small-bites/ui/feedback/status-message'
import { RecipeCarouselSkeleton } from '@small-bites/ui/feedback/recipe-carousel-skeleton'
import { VisuallyHidden } from '@small-bites/ui/accessibility/visually-hidden'
import { ContentContainer } from '@small-bites/ui/layout/content-container'
import { Stack } from '@small-bites/ui/layout/stack'
import { RecipeTeaserLink } from '@small-bites/ui/navigation/recipe-teaser-link'
import { Heading } from '@small-bites/ui/typography/heading'

type QuickestRecipesProps = {
  heading: string
  copy: Pick<
    HomePage['recipeListing'],
    'readRecipeLabel' | 'loadingMessage' | 'emptyMessage' | 'errorMessage'
  >
}

export function QuickestRecipes(props: QuickestRecipesProps) {
  return (
    <ContentContainer width="wide" divider paddingBlock="section">
      <Suspense
        fallback={
          <Stack gap="none" aria-busy="true">
            <VisuallyHidden>
              <StatusMessage>{props.copy.loadingMessage}</StatusMessage>
            </VisuallyHidden>
            <RecipeCarouselSkeleton />
          </Stack>
        }
      >
        <QuickestRecipesContent {...props} />
      </Suspense>
    </ContentContainer>
  )
}

async function QuickestRecipesContent({ heading, copy }: QuickestRecipesProps) {
  await connection()
  let result: RecipeQueryResult
  try {
    result = await getRecipes({ sort: 'quickest', limit: 5 })
  } catch (error) {
    console.error('Unable to load quickest recipes.', error)
    return <StatusMessage>{copy.errorMessage}</StatusMessage>
  }

  return (
    <Stack gap="md">
      <Heading id="quickest-recipes-heading">{heading}</Heading>
      {result.docs.length === 0 ? (
        <StatusMessage>{copy.emptyMessage}</StatusMessage>
      ) : (
        <RecipeCarousel aria-labelledby="quickest-recipes-heading">
          <RecipeCarouselContent>
            {result.docs.map((recipe) => (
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
