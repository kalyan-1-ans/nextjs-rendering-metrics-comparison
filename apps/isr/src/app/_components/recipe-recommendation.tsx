'use client'

import Link from 'next/link'
import { RecipeTeaser } from '@small-bites/ui/content/recipe-teaser'
import { RecipeTeaserSkeleton } from '@small-bites/ui/feedback/recipe-teaser-skeleton'
import type { HomePage } from '@small-bites/cms-types'
import { useRecipeRecommendationQuery } from '@/state/recipe'

type RecipeRecommendationProps = {
  copy: Pick<HomePage['recommendations'], 'resultHeading' | 'readRecipeLabel'>
}

export function RecipeRecommendation({ copy }: RecipeRecommendationProps) {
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
      headingAs="h3"
      description={recipe.recommendationSummary || recipe.summary}
      href={`/recipes/${recipe.slug}`}
      linkLabel={copy.readRecipeLabel}
      linkComponent={Link}
    />
  )
}
