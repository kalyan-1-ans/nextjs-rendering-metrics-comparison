'use client'

import { useOptimistic, useState, useTransition, type ReactNode } from 'react'
import type { HomePage } from '@small-bites/cms-types'
import type { DietStyle, Preferences } from '@small-bites/db/types'
import { FormField } from '@small-bites/ui/forms/form-field'
import { RadioGroup } from '@small-bites/ui/forms/radio-group'
import { ToggleButton } from '@small-bites/ui/forms/toggle-button'
import { RecipeTeaserSkeleton } from '@small-bites/ui/feedback/recipe-teaser-skeleton'
import { Stack } from '@small-bites/ui/layout/stack'
import { Heading } from '@small-bites/ui/typography/heading'
import { Text } from '@small-bites/ui/typography/text'
import { savePreference } from '@/app/_actions/preferences'
import { applyPreferenceChange, type PreferenceChange } from '@/lib/preferences'

const dietOptions = [
  ['any', 'everythingLabel'],
  ['vegetarian', 'vegetarianLabel'],
  ['non-vegetarian', 'nonVegetarianLabel'],
  ['vegan', 'veganLabel'],
  ['pescatarian', 'pescatarianLabel'],
] as const
const freeFromOptions = [
  ['dairy-free', 'dairyFreeLabel'],
  ['gluten-free', 'glutenFreeLabel'],
] as const

type Props = { copy: HomePage['recommendations']; preferences: Preferences; children: ReactNode }

export function RecipePersonalizedForm({ copy, preferences, children }: Props) {
  const [selection, updateSelection] = useOptimistic(preferences, applyPreferenceChange)
  const [isPending, startTransition] = useTransition()
  const [failed, setFailed] = useState(false)

  function save(change: PreferenceChange) {
    setFailed(false)
    startTransition(async () => {
      updateSelection(change)
      try {
        setFailed(!(await savePreference(change)))
      } catch {
        setFailed(true)
      }
    })
  }

  return (
    <>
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
              options={dietOptions.map(([value, label]) => ({ value, label: copy[label] }))}
              value={selection.dietStyle}
              onValueChange={(dietStyle) => save({ dietStyle: dietStyle as DietStyle })}
            />
          </FormField>
        </Stack>
        <FormField legend={copy.freeFromLabel}>
          <Stack direction="row" gap="xs">
            {freeFromOptions.map(([value, label]) => (
              <ToggleButton
                key={value}
                pressed={selection.freeFrom.includes(value)}
                onPressedChange={(pressed) => save({ freeFrom: value, pressed })}
              >
                {copy[label]}
              </ToggleButton>
            ))}
          </Stack>
        </FormField>
        {failed ? (
          <Text role="alert" tone="error">
            Unable to save your preferences. Please try again.
          </Text>
        ) : null}
      </Stack>
      {isPending ? <RecipeTeaserSkeleton /> : children}
    </>
  )
}
