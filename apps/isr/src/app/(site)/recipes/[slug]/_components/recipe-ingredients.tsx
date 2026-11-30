'use client'

import { useId, useState } from 'react'
import type { Recipe, RecipePage } from '@small-bites/cms-types'
import { RadioGroup } from '@small-bites/ui/forms/radio-group'
import { Stack } from '@small-bites/ui/layout/stack'
import { Heading } from '@small-bites/ui/typography/heading'
import { Text } from '@small-bites/ui/typography/text'

type RecipeIngredientsProps = Pick<Recipe, 'baseServings' | 'ingredients'> & {
  heading: string
  copy: RecipePage['servings']
}

const numberFormatter = new Intl.NumberFormat('en-AU', { maximumFractionDigits: 2 })

export function RecipeIngredients({
  baseServings,
  ingredients,
  heading,
  copy,
}: RecipeIngredientsProps) {
  const id = useId()
  const [servings, setServings] = useState(baseServings)
  const servingOptions = [...new Set([2, 4, 6, baseServings])].sort((a, b) => a - b)

  return (
    <Stack as="section" gap="compact" aria-labelledby={`${id}-heading`}>
      <Heading id={`${id}-heading`} as="h2" size="section">
        {heading}
      </Heading>
      <Stack direction="row" align="center" gap="compact">
        <Text as="span" id={`${id}-servings`} tone="muted">
          {copy.label}
        </Text>
        <RadioGroup
          aria-labelledby={`${id}-servings`}
          layout="inline"
          size="sm"
          value={servings}
          onValueChange={setServings}
          options={servingOptions.map((value) => ({
            value,
            label: copy.optionTemplate.replace('{servings}', String(value)),
          }))}
        />
      </Stack>
      <Text as="ul" tone="prose">
        {ingredients.map((ingredient) => {
          const amount =
            ingredient.quantity === null || ingredient.quantity === undefined
              ? ''
              : `${numberFormatter.format((ingredient.quantity * servings) / baseServings)}${ingredient.unit ? ` ${ingredient.unit}` : ''} `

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
  )
}
