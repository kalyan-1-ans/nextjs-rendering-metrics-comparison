'use client'

import { useAtomValue, useSetAtom } from 'jotai'
import { FormField } from '@small-bites/ui/forms/form-field'
import { RadioGroup } from '@small-bites/ui/forms/radio-group'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@small-bites/ui/forms/select'
import { Stack } from '@small-bites/ui/layout/stack'
import { Text } from '@small-bites/ui/typography/text'
import { StatusMessage } from '@small-bites/ui/feedback/status-message'
import type { HomeRecipe } from '@small-bites/cms-data'
import { recipeFilterAtom } from '@/state/recipe-filter'
import { HomePage } from '@small-bites/cms-types'

type MealFilter = 'all' | HomeRecipe['mealType']

const mealOptions = [
  ['all', 'allLabel'],
  ['breakfast', 'breakfastLabel'],
  ['brunch', 'brunchLabel'],
  ['lunch', 'lunchLabel'],
  ['dinner', 'dinnerLabel'],
  ['snack', 'snackLabel'],
] as const satisfies [MealFilter, keyof HomePage['mealFilters']][]

type RecipeBrowserFilterProps = {
  copy: HomePage
  countMessage?: string
  isLoading: boolean
}

export function RecipeBrowserFilter({ copy, countMessage, isLoading }: RecipeBrowserFilterProps) {
  const filters = useAtomValue(recipeFilterAtom)
  const setFilters = useSetAtom(recipeFilterAtom)

  return (
    <Stack gap="field">
      <FormField legend={copy.mealFilters.label}>
        <RadioGroup
          layout="inline"
          variant="button"
          options={mealOptions.map(([value, labelKey]) => ({
            value,
            label: copy.mealFilters[labelKey],
          }))}
          value={filters.mealType}
          onValueChange={(value) =>
            setFilters((current) => ({ ...current, mealType: value as MealFilter }))
          }
        />
      </FormField>
      <Stack direction="row" align="center" justify="between" gap="controls">
        <StatusMessage>{!isLoading ? countMessage : ''}</StatusMessage>
        <Stack as="label" direction="row" align="center" gap="compact">
          <Text as="span" variant="caption" tone="muted">
            {copy.sorting.label}
          </Text>
          <Select
            value={filters.sort}
            onValueChange={(value) => {
              if (value) {
                setFilters((current) => ({ ...current, sort: value as typeof current.sort }))
              }
            }}
          >
            <SelectTrigger aria-label={copy.sorting.label} width="standard">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">{copy.sorting.newestLabel}</SelectItem>
              <SelectItem value="oldest">{copy.sorting.oldestLabel}</SelectItem>
              <SelectItem value="quickest">{copy.sorting.quickestLabel}</SelectItem>
              <SelectItem value="title">{copy.sorting.titleLabel}</SelectItem>
            </SelectContent>
          </Select>
        </Stack>
      </Stack>
    </Stack>
  )
}
