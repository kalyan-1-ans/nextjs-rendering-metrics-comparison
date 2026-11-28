import type { ComponentProps } from 'react'
import Link from 'next/link'
import { TextLink } from '@small-bites/ui/navigation/text-link'
import { Divider } from '@small-bites/ui/content/divider'
import { Heading } from '@small-bites/ui/typography/heading'
import { Text } from '@small-bites/ui/typography/text'
import { PageTimestamps } from '@small-bites/ui/data-display/page-timestamps'
import { PageContent } from '@small-bites/ui/layout/page-content'
import { Stack } from '@small-bites/ui/layout/stack'
import type { getRecipeContent } from '@small-bites/cms-data'

type RecipeContent = Awaited<ReturnType<typeof getRecipeContent>>

type RecipeDetailProps = {
  recipe: NonNullable<RecipeContent['recipe']>
  recommendation: RecipeContent['recommendation'] | undefined
  copy: RecipeContent['recipePage']
  timestampLabels: ComponentProps<typeof PageTimestamps>['labels']
  renderedAt: string
}

const mealTypeKeys = {
  breakfast: 'breakfastLabel',
  brunch: 'brunchLabel',
  lunch: 'lunchLabel',
  dinner: 'dinnerLabel',
  snack: 'snackLabel',
} as const

const numberFormatter = new Intl.NumberFormat('en-AU', { maximumFractionDigits: 2 })

export function RecipeDetail({
  recipe,
  recommendation,
  copy,
  timestampLabels,
  renderedAt,
}: RecipeDetailProps) {
  const mealLabel = copy.metadata[mealTypeKeys[recipe.mealType]]

  return (
    <PageContent
      timestamps={
        <PageTimestamps
          createdAt={recipe.createdAt}
          updatedAt={recipe.updatedAt}
          renderedAt={renderedAt}
          labels={timestampLabels}
        />
      }
    >
      <TextLink href="/" linkComponent={Link}>
        {copy.navigation.backLabel}
      </TextLink>
      <Stack as="article" gap="section">
        <Stack as="header" gap="compact">
          <Text variant="eyebrow" tone="accent">
            {mealLabel} ·{' '}
            {copy.metadata.cookingTimeTemplate.replace('{minutes}', String(recipe.cookingMinutes))}
          </Text>
          <Heading as="h1" size="page" preserveLines>
            {recipe.title}
          </Heading>
          <Text tone="muted" measure="prose">
            {recipe.introduction}
          </Text>
        </Stack>

        <Stack as="section" gap="compact" aria-labelledby="why-recommended-heading">
          <Heading as="h2" id="why-recommended-heading" size="section">
            {copy.sections.whyRecommendedHeading}
          </Heading>
          <Text tone="prose">{recipe.whyRecommended}</Text>
        </Stack>

        <Stack as="section" gap="compact" aria-labelledby="ingredients-heading">
          <Heading as="h2" id="ingredients-heading" size="section">
            {copy.sections.ingredientsHeading}
          </Heading>
          <Text as="ul" tone="prose">
            {recipe.ingredients.map((ingredient) => {
              const amount =
                ingredient.quantity === null || ingredient.quantity === undefined
                  ? ''
                  : `${numberFormatter.format(ingredient.quantity)}${ingredient.unit ? ` ${ingredient.unit}` : ''} `
              return (
                <li key={ingredient.id ?? ingredient.name}>
                  {amount}
                  {ingredient.name}
                  {ingredient.note ? `, ${ingredient.note}` : ''}
                </li>
              )
            })}
          </Text>
        </Stack>

        <Stack as="section" gap="compact" aria-labelledby="instructions-heading">
          <Heading as="h2" id="instructions-heading" size="section">
            {copy.sections.instructionsHeading}
          </Heading>
          <Text as="ol" tone="prose">
            {recipe.instructions.map((step, index) => (
              <li key={step.id ?? index}>{step.instruction}</li>
            ))}
          </Text>
        </Stack>

        {recipe.tip ? (
          <Stack
            as="aside"
            gap="xs"
            surface="muted"
            padding="sm"
            aria-labelledby="recipe-tip-heading"
          >
            <Heading as="h2" id="recipe-tip-heading" size="card">
              {copy.sections.tipHeading}
            </Heading>
            <Text tone="muted">{recipe.tip}</Text>
          </Stack>
        ) : null}

        <Divider />
        <Stack as="section" gap="compact" aria-labelledby="more-recipes-heading">
          <Text id="more-recipes-heading" variant="eyebrow" tone="accent">
            {copy.recommendations.heading}
          </Text>
          {recommendation ? (
            <>
              <Heading as="h2" size="section">
                {recommendation.title}
              </Heading>
              <Text tone="muted">
                {recommendation.recommendationSummary || recommendation.summary}
              </Text>
              <TextLink href={`/recipes/${recommendation.slug}`} linkComponent={Link}>
                {copy.recommendations.readRecipeLabel}
              </TextLink>
            </>
          ) : (
            <Text tone="muted">{copy.recommendations.emptyMessage}</Text>
          )}
        </Stack>
      </Stack>
    </PageContent>
  )
}
