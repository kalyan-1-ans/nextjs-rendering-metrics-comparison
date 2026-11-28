'use client'

import { useMemo, useState } from 'react'
import { ToggleButton } from '../forms/toggle-button'
import { Radio, RadioGroup } from '../forms/radio'
import { TextLink } from '../forms/text-link'
import { Heading } from '../typography/heading'
import { Text } from '../typography/text'
import { StatusMessage } from '../feedback/status-message'
import { ContentContainer } from '../layout/content-container'
import type { RecipeExperienceCopy, RecipeExperienceRecipe } from './recipe-experience.types'

type DietStyle = 'any' | 'vegetarian' | 'non-vegetarian' | 'vegan' | 'pescatarian'
type FreeFrom = 'dairy-free' | 'gluten-free'

const dietOptions = [
  ['any', 'everythingLabel'],
  ['vegetarian', 'vegetarianLabel'],
  ['non-vegetarian', 'nonVegetarianLabel'],
  ['vegan', 'veganLabel'],
  ['pescatarian', 'pescatarianLabel'],
] as const satisfies [DietStyle, keyof RecipeExperienceCopy['recommendations']][]

const freeFromOptions = [
  ['dairy-free', 'dairyFreeLabel'],
  ['gluten-free', 'glutenFreeLabel'],
] as const satisfies [FreeFrom, keyof RecipeExperienceCopy['recommendations']][]

type RecipeRecommendationsProps = {
  copy: RecipeExperienceCopy['recommendations']
  recipes: RecipeExperienceRecipe[]
}

export function RecipeRecommendations({ copy, recipes }: RecipeRecommendationsProps) {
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
      <section
        aria-labelledby="recipe-preferences-heading"
        className="border border-border p-5 sm:p-8"
      >
        <Heading id="recipe-preferences-heading" size="section" className="mb-5">
          {copy.heading}
        </Heading>
        <Text tone="muted" className="mb-6">
          {copy.description}
        </Text>
        <fieldset className="space-y-3">
          <legend className="mb-3 text-sm font-medium">{copy.preferenceLabel}</legend>
          <RadioGroup
            layout="inline"
            value={dietStyle}
            onValueChange={setDietStyle}
            aria-label={copy.preferenceLabel}
          >
            {dietOptions.map(([value, labelKey]) => (
              <Radio key={value} variant="button" value={value}>
                {copy[labelKey]}
              </Radio>
            ))}
          </RadioGroup>
        </fieldset>
        <fieldset className="mt-5 space-y-3">
          <legend className="mb-3 text-sm font-medium">{copy.freeFromLabel}</legend>
          <div className="flex flex-wrap gap-2">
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
          </div>
        </fieldset>
        <div className="mt-8 border-t border-border pt-6">
          <Text variant="eyebrow" tone="accent" className="mb-2">
            {copy.resultHeading}
          </Text>
          <StatusMessage>{featuredRecipe ? '' : copy.emptyMessage}</StatusMessage>
          {featuredRecipe ? (
            <>
              <Heading size="title" className="mb-2">
                {featuredRecipe.title}
              </Heading>
              <Text tone="muted" className="mb-3">
                {featuredRecipe.recommendationSummary || featuredRecipe.summary}
              </Text>
              <TextLink href={`/recipes/${featuredRecipe.slug}`}>{copy.readRecipeLabel}</TextLink>
            </>
          ) : null}
        </div>
      </section>
    </ContentContainer>
  )
}
