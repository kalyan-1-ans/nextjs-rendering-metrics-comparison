import { Suspense } from 'react'
import Link from 'next/link'
import type { HomePage } from '@small-bites/cms-types'
import { getRecipeRecommendation } from '@small-bites/cms-data'
import { RecipeTeaser, type RecipeTeaserProps } from '@small-bites/ui/content/recipe-teaser'
import { RecipeTeaserSkeleton } from '@small-bites/ui/feedback/recipe-teaser-skeleton'
import { getPreferences } from '@/lib/preference-owner'

type Props = Pick<RecipeTeaserProps, 'headingAs'> & {
  copy: Pick<HomePage['recommendations'], 'resultHeading' | 'readRecipeLabel'>
}

export function RecipeRecommendation(props: Props) {
  return (
    <Suspense fallback={<RecipeTeaserSkeleton />}>
      <RecommendationContent {...props} />
    </Suspense>
  )
}

async function RecommendationContent({ copy, headingAs = 'h3' }: Props) {
  const preferences = await getPreferences()
  const recipe = await getRecipeRecommendation(preferences)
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
