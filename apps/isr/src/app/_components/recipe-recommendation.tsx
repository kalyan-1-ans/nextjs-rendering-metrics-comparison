import Link from 'next/link'
import { RecipeTeaser } from '@small-bites/ui/content/recipe-teaser'
import type { HomeRecipe } from '@small-bites/cms-data'
import type { HomePage } from '@small-bites/cms-types'

type RecipeRecommendationProps = {
  copy: Pick<HomePage['recommendations'], 'resultHeading' | 'readRecipeLabel'>
  recipe: HomeRecipe
}

export function RecipeRecommendation({ copy, recipe }: RecipeRecommendationProps) {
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
