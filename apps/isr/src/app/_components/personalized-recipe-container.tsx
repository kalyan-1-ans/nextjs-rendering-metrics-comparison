'use client'

import { Suspense } from 'react'
import { SelectionFormSkeleton } from '@small-bites/ui/feedback/selection-form-skeleton'
import { RecipeTeaserSkeleton } from '@small-bites/ui/feedback/recipe-teaser-skeleton'
import { ContentContainer } from '@small-bites/ui/layout/content-container'
import { RecipeRecommendation } from './recipe-recommendation'
import { RecipePersonalizedForm } from './recipe-personalized-form'
import { Stack } from '@small-bites/ui/layout/stack'
import type { HomePage } from '@small-bites/cms-types'
import { useAtomValue } from 'jotai'
import { userIdAtom } from '@/state/auth'

type PersonalizedRecipeContainerProps = {
  copy: HomePage['recommendations']
}

const preferencesFormSkeleton = (
  <SelectionFormSkeleton
    groups={[
      { optionCount: 5, optionStyle: 'pill' },
      { optionCount: 2, optionStyle: 'rectangle' },
    ]}
  />
)

export function PersonalizedRecipeContainer({ copy }: PersonalizedRecipeContainerProps) {
  const userId = useAtomValue(userIdAtom)

  return (
    <ContentContainer width="wide">
      <Stack
        as="section"
        aria-busy={!userId || undefined}
        aria-label={copy.heading}
        surface="outlined"
        padding="panel"
        gap="lg"
      >
        {userId ? (
          <>
            <Suspense fallback={preferencesFormSkeleton}>
              <RecipePersonalizedForm copy={copy} />
            </Suspense>
            <Suspense fallback={<RecipeTeaserSkeleton />}>
              <RecipeRecommendation copy={copy} />
            </Suspense>
          </>
        ) : (
          <PreferencesLoading />
        )}
      </Stack>
    </ContentContainer>
  )
}

function PreferencesLoading() {
  return (
    <>
      {preferencesFormSkeleton}
      <RecipeTeaserSkeleton />
    </>
  )
}
