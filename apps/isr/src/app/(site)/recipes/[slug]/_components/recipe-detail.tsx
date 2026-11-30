import Link from 'next/link'
import { TextLink } from '@small-bites/ui/navigation/text-link'
import { Callout } from '@small-bites/ui/content/callout'
import { ContentSection } from '@small-bites/ui/content/content-section'
import { PageIntroduction } from '@small-bites/ui/content/page-introduction'
import { Heading } from '@small-bites/ui/typography/heading'
import { Text } from '@small-bites/ui/typography/text'
import { PageContent, type PageContentProps } from '@small-bites/ui/layout/page-content'
import { Stack } from '@small-bites/ui/layout/stack'
import type { getRecipeContent } from '@small-bites/cms-data'
import { RecipeRecommendation } from '@/app/_components/recipe-recommendation'
import { RecipeIngredients } from './recipe-ingredients'

type RecipeContent = Awaited<ReturnType<typeof getRecipeContent>>

type RecipeDetailProps = {
  recipe: NonNullable<RecipeContent['recipe']>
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

export function RecipeDetail({
  recipe,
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

        <RecipeIngredients
          key={recipe.id}
          heading={copy.sections.ingredientsHeading}
          copy={copy.servings}
          baseServings={recipe.baseServings}
          ingredients={recipe.ingredients}
        />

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

        <RecipeRecommendation
          copy={{
            resultHeading: copy.recommendations.heading,
            readRecipeLabel: copy.recommendations.readRecipeLabel,
          }}
          headingAs="h2"
        />
      </Stack>
    </PageContent>
  )
}
