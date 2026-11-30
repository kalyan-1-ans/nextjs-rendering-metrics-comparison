'use client'

import { Suspense } from 'react'
import Link from 'next/link'
import { useAtomValue } from 'jotai'
import { RecipeTeaser, type RecipeTeaserProps } from '@small-bites/ui/content/recipe-teaser'
import { RecipeTeaserSkeleton } from '@small-bites/ui/feedback/recipe-teaser-skeleton'
import type { HomePage } from '@small-bites/cms-types'
import { useRecipeRecommendationQuery } from '@/state/recipe'
import { userIdAtom } from '@/state/auth'

type RecipeRecommendationProps = Pick<RecipeTeaserProps, 'headingAs'> & {
  copy: Pick<HomePage['recommendations'], 'resultHeading' | 'readRecipeLabel'>
}

export function RecipeRecommendation(props: RecipeRecommendationProps) {
  const userId = useAtomValue(userIdAtom)

  return userId ? (
    <Suspense fallback={<RecipeTeaserSkeleton />}>
      <RecipeRecommendationContent {...props} />
    </Suspense>
  ) : (
    <RecipeTeaserSkeleton />
  )
}

function RecipeRecommendationContent({ copy, headingAs = 'h3' }: RecipeRecommendationProps) {
  const { data: recipe, isRefetching } = useRecipeRecommendationQuery()

  if (isRefetching) {
    return <RecipeTeaserSkeleton />
  }

  if (!recipe) {
    return null
  }

  return (
    <RecipeTeaser
      eyebrow={copy.resultHeading}
      heading={recipe.title}
      headingAs={headingAs}
      description={recipe.recommendationSummary || recipe.summary}
      href={`/recipes/${recipe.slug}`}
      linkLabel={copy.readRecipeLabel}
      linkComponent={Link}
    />
  )
}
