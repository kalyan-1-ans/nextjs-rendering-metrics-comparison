'use client'

import { Suspense, useMemo } from 'react'
import { SelectionFormSkeleton } from '@small-bites/ui/feedback/selection-form-skeleton'
import { RecipeTeaserSkeleton } from '@small-bites/ui/feedback/recipe-teaser-skeleton'
import { ContentContainer } from '@small-bites/ui/layout/content-container'
import type { HomeRecipe } from '@small-bites/cms-data'
import { RecipeRecommendation } from './recipe-recommendation'
import { RecipePersonalizedForm } from './recipe-personalized-form'
import { Stack } from '@small-bites/ui/layout/stack'
import { HomePage } from '@small-bites/cms-types'
import { useAtomValue } from 'jotai'
import { defaultPreferences, usePreferencesQuery } from '@/state/preferences'
import { userIdAtom } from '@/state/auth'

type PersonalizedRecipeContainerProps = {
  copy: HomePage['recommendations']
  recipes: HomeRecipe[]
}

export function PersonalizedRecipeContainer({ copy, recipes }: PersonalizedRecipeContainerProps) {
  const userId = useAtomValue(userIdAtom)

  return (
    <Suspense fallback={<PreferencesLoading copy={copy} />}>
      {userId ? (
        <PersonalizedRecipeContent copy={copy} recipes={recipes} userId={userId} />
      ) : (
        <PreferencesLoading copy={copy} />
      )}
    </Suspense>
  )
}

function PreferencesLoading({ copy }: Pick<PersonalizedRecipeContainerProps, 'copy'>) {
  return (
    <ContentContainer width="wide">
      <Stack
        as="section"
        aria-busy="true"
        aria-label={copy.heading}
        surface="outlined"
        padding="panel"
        gap="lg"
      >
        <SelectionFormSkeleton
          groups={[
            { optionCount: 5, optionStyle: 'pill' },
            { optionCount: 2, optionStyle: 'rectangle' },
          ]}
        />
        <RecipeTeaserSkeleton />
      </Stack>
    </ContentContainer>
  )
}

function PersonalizedRecipeContent({
  copy,
  recipes,
  userId,
}: PersonalizedRecipeContainerProps & { userId: string }) {
  const { data: savedPreferences } = usePreferencesQuery(userId)
  const preferences = savedPreferences ?? defaultPreferences
  const recommendedRecipes = useMemo(
    () =>
      recipes.filter((recipe) => {
        const tags = recipe.dietaryTags ?? []
        return (
          (preferences.dietStyle === 'any' || tags.includes(preferences.dietStyle)) &&
          preferences.freeFrom.every((tag) => tags.includes(tag))
        )
      }),
    [preferences, recipes],
  )
  const featuredRecipe = recommendedRecipes[0]

  return (
    <ContentContainer width="wide">
      <Stack
        as="section"
        aria-labelledby="recipe-preferences-heading"
        surface="outlined"
        padding="panel"
        gap="lg"
      >
        <RecipePersonalizedForm copy={copy} />
        <Stack gap="none">
          {featuredRecipe && <RecipeRecommendation copy={copy} recipe={featuredRecipe} />}
        </Stack>
      </Stack>
    </ContentContainer>
  )
}
