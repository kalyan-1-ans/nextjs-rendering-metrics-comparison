'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { RecipeTeaser } from '@small-bites/ui/content/recipe-teaser'
import { ToggleButton } from '@small-bites/ui/forms/toggle-button'
import { FormField } from '@small-bites/ui/forms/form-field'
import { RadioGroup } from '@small-bites/ui/forms/radio-group'
import { Heading } from '@small-bites/ui/typography/heading'
import { Text } from '@small-bites/ui/typography/text'
import { StatusMessage } from '@small-bites/ui/feedback/status-message'
import { ContentContainer } from '@small-bites/ui/layout/content-container'
import type { getHomeContent, HomeRecipe } from '@small-bites/cms-data'
import { Stack } from '@small-bites/ui/layout/stack'

type HomeCopy = Awaited<ReturnType<typeof getHomeContent>>

type DietStyle = 'any' | 'vegetarian' | 'non-vegetarian' | 'vegan' | 'pescatarian'
type FreeFrom = 'dairy-free' | 'gluten-free'

const dietOptions = [
  ['any', 'everythingLabel'],
  ['vegetarian', 'vegetarianLabel'],
  ['non-vegetarian', 'nonVegetarianLabel'],
  ['vegan', 'veganLabel'],
  ['pescatarian', 'pescatarianLabel'],
] as const satisfies [DietStyle, keyof HomeCopy['recommendations']][]

const freeFromOptions = [
  ['dairy-free', 'dairyFreeLabel'],
  ['gluten-free', 'glutenFreeLabel'],
] as const satisfies [FreeFrom, keyof HomeCopy['recommendations']][]

type PersonalizedRecipeContainerProps = {
  copy: HomeCopy['recommendations']
  recipes: HomeRecipe[]
}

export function PersonalizedRecipeContainer({ copy, recipes }: PersonalizedRecipeContainerProps) {
  const [dietStyle, setDietStyle] = useState<DietStyle>('any')
  const [freeFrom, setFreeFrom] = useState<FreeFrom[]>([])
  const recommendedRecipes = useMemo(
    () =>
      recipes.filter((recipe) => {
        const tags = recipe.dietaryTags ?? []
        return (
          (dietStyle === 'any' || tags.includes(dietStyle)) &&
          freeFrom.every((tag) => tags.includes(tag))
        )
      }),
    [dietStyle, freeFrom, recipes],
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
        <Stack gap="field">
          <Stack gap="md">
            <Stack gap="field">
              <Heading id="recipe-preferences-heading" size="section">
                {copy.heading}
              </Heading>
              <Text tone="muted">{copy.description}</Text>
            </Stack>
            <FormField legend={copy.preferenceLabel}>
              <RadioGroup
                layout="inline"
                variant="button"
                options={dietOptions.map(([value, labelKey]) => ({ value, label: copy[labelKey] }))}
                value={dietStyle}
                onValueChange={setDietStyle}
              />
            </FormField>
          </Stack>
          <FormField legend={copy.freeFromLabel}>
            <Stack direction="row" gap="xs">
              {freeFromOptions.map(([value, labelKey]) => (
                <ToggleButton
                  key={value}
                  pressed={freeFrom.includes(value)}
                  onPressedChange={(pressed) =>
                    setFreeFrom((current) =>
                      pressed ? [...current, value] : current.filter((tag) => tag !== value),
                    )
                  }
                >
                  {copy[labelKey]}
                </ToggleButton>
              ))}
            </Stack>
          </FormField>
        </Stack>
        <Stack gap="none">
          {featuredRecipe ? (
            <RecipeTeaser
              eyebrow={copy.resultHeading}
              heading={featuredRecipe.title}
              headingAs="h3"
              description={featuredRecipe.recommendationSummary || featuredRecipe.summary}
              href={`/recipes/${featuredRecipe.slug}`}
              linkLabel={copy.readRecipeLabel}
              linkComponent={Link}
            />
          ) : (
            <Stack divider="top" paddingTop="md" gap="xs">
              <Text variant="eyebrow" tone="accent">
                {copy.resultHeading}
              </Text>
            </Stack>
          )}
          <StatusMessage>{featuredRecipe ? '' : copy.emptyMessage}</StatusMessage>
        </Stack>
      </Stack>
    </ContentContainer>
  )
}
