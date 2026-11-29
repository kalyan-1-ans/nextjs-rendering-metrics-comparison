import Link from 'next/link'
import { TextLink } from '@small-bites/ui/navigation/text-link'
import { Callout } from '@small-bites/ui/content/callout'
import { ContentSection } from '@small-bites/ui/content/content-section'
import { Divider } from '@small-bites/ui/content/divider'
import { PageIntroduction } from '@small-bites/ui/content/page-introduction'
import { RecipeTeaser } from '@small-bites/ui/content/recipe-teaser'
import { Heading } from '@small-bites/ui/typography/heading'
import { Text } from '@small-bites/ui/typography/text'
import { PageContent, type PageContentProps } from '@small-bites/ui/layout/page-content'
import { Stack } from '@small-bites/ui/layout/stack'
import type { getRecipeContent } from '@small-bites/cms-data'

type RecipeContent = Awaited<ReturnType<typeof getRecipeContent>>

type RecipeDetailProps = {
  recipe: NonNullable<RecipeContent['recipe']>
  recommendation: RecipeContent['recommendation'] | undefined
  copy: RecipeContent['recipePage']
  timestampLabels: PageContentProps['timestampLabels']
  serverRenderedAt: string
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
  serverRenderedAt,
}: RecipeDetailProps) {
  const eyebrow = [
    copy.metadata[mealTypeKeys[recipe.mealType]],
    copy.metadata.cookingTimeTemplate.replace('{minutes}', String(recipe.cookingMinutes)),
    copy.metadata.servingsTemplate.replace('{servings}', String(recipe.baseServings)),
  ].join(' · ')

  return (
    <PageContent
      createdAt={recipe.createdAt}
      updatedAt={recipe.updatedAt}
      serverRenderedAt={serverRenderedAt}
      timestampLabels={timestampLabels}
    >
      <TextLink href="/" linkComponent={Link}>
        {copy.navigation.backLabel}
      </TextLink>
      <Stack as="article" gap="section">
        <PageIntroduction
          eyebrow={eyebrow}
          heading={recipe.title}
          description={recipe.introduction}
        />

        <ContentSection
          heading={copy.sections.whyRecommendedHeading}
          paragraphs={[recipe.whyRecommended]}
        />

        <Stack as="section" gap="compact">
          <Heading as="h2" size="section">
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

        <Stack as="section" gap="compact">
          <Heading as="h2" size="section">
            {copy.sections.instructionsHeading}
          </Heading>
          <Text as="ol" tone="prose">
            {recipe.instructions.map((step, index) => (
              <li key={step.id ?? index}>{step.instruction}</li>
            ))}
          </Text>
        </Stack>

        {recipe.tip ? <Callout heading={copy.sections.tipHeading}>{recipe.tip}</Callout> : null}

        {recommendation ? (
          <RecipeTeaser
            eyebrow={copy.recommendations.heading}
            heading={recommendation.title}
            description={recommendation.recommendationSummary || recommendation.summary}
            href={`/recipes/${recommendation.slug}`}
            linkLabel={copy.recommendations.readRecipeLabel}
            linkComponent={Link}
          />
        ) : (
          <>
            <Divider />
            <Stack as="section" gap="compact">
              <Heading as="h2" size="section">
                {copy.recommendations.heading}
              </Heading>
              <Text tone="muted">{copy.recommendations.emptyMessage}</Text>
            </Stack>
          </>
        )}
      </Stack>
    </PageContent>
  )
}
