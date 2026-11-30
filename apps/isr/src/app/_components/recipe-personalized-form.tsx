import { FormField } from '@small-bites/ui/forms/form-field'
import { RadioGroup } from '@small-bites/ui/forms/radio-group'
import { ToggleButton } from '@small-bites/ui/forms/toggle-button'
import { Stack } from '@small-bites/ui/layout/stack'
import { Heading } from '@small-bites/ui/typography/heading'
import { Text } from '@small-bites/ui/typography/text'
import type { HomePage } from '@small-bites/cms-types'
import type { DietStyle, FreeFrom } from '@small-bites/db/types'
import { useAtomValue } from 'jotai'
import { usePreferenceMutation, usePreferencesQuery } from '@/state/preferences'
import { userIdAtom } from '@/state/auth'

type DietLabel =
  | 'everythingLabel'
  | 'vegetarianLabel'
  | 'nonVegetarianLabel'
  | 'veganLabel'
  | 'pescatarianLabel'
type FreeFromLabel = 'dairyFreeLabel' | 'glutenFreeLabel'

const dietOptions = [
  ['any', 'everythingLabel'],
  ['vegetarian', 'vegetarianLabel'],
  ['non-vegetarian', 'nonVegetarianLabel'],
  ['vegan', 'veganLabel'],
  ['pescatarian', 'pescatarianLabel'],
] as const satisfies [DietStyle, DietLabel][]

const freeFromOptions = [
  ['dairy-free', 'dairyFreeLabel'],
  ['gluten-free', 'glutenFreeLabel'],
] as const satisfies [FreeFrom, FreeFromLabel][]

type RecipePersonalizedFormProps = {
  copy: Pick<
    HomePage['recommendations'],
    | 'heading'
    | 'description'
    | 'preferenceLabel'
    | 'everythingLabel'
    | 'vegetarianLabel'
    | 'nonVegetarianLabel'
    | 'veganLabel'
    | 'pescatarianLabel'
    | 'freeFromLabel'
    | 'dairyFreeLabel'
    | 'glutenFreeLabel'
  >
}

export function RecipePersonalizedForm({ copy }: RecipePersonalizedFormProps) {
  const userId = useAtomValue(userIdAtom)

  return userId ? <RecipePersonalizedFormContent key={userId} copy={copy} userId={userId} /> : null
}

function RecipePersonalizedFormContent({
  copy,
  userId,
}: RecipePersonalizedFormProps & { userId: string }) {
  const { data: savedPreferences } = usePreferencesQuery()
  const { preferences, savePreferences } = usePreferenceMutation(userId, savedPreferences)

  return (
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
            value={preferences.dietStyle}
            onValueChange={(dietStyle) => savePreferences({ dietStyle })}
          />
        </FormField>
      </Stack>
      <FormField legend={copy.freeFromLabel}>
        <Stack direction="row" gap="xs">
          {freeFromOptions.map(([value, labelKey]) => (
            <ToggleButton
              key={value}
              pressed={preferences.freeFrom.includes(value)}
              onPressedChange={(pressed) => savePreferences({ freeFrom: value, pressed })}
            >
              {copy[labelKey]}
            </ToggleButton>
          ))}
        </Stack>
      </FormField>
    </Stack>
  )
}
