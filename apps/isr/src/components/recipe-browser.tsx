'use client'

import { useMemo, useState } from 'react'
import { FormField } from '@small-bites/ui/forms/form-field'
import { RadioGroup } from '@small-bites/ui/forms/radio-group'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@small-bites/ui/forms/select'
import { ContentListing } from './content-listing'
import type { getHomeContent, HomeRecipe } from '@small-bites/cms-data'

type HomeCopy = Awaited<ReturnType<typeof getHomeContent>>['home']
type MealFilter = 'all' | HomeRecipe['mealType']
type SortOption = 'newest' | 'oldest' | 'quickest' | 'title'

const mealOptions = [
  ['all', 'allLabel'],
  ['breakfast', 'breakfastLabel'],
  ['brunch', 'brunchLabel'],
  ['lunch', 'lunchLabel'],
  ['dinner', 'dinnerLabel'],
  ['snack', 'snackLabel'],
] as const satisfies [MealFilter, keyof HomeCopy['mealFilters']][]

type RecipeBrowserProps = {
  home: HomeCopy
  recipes: HomeRecipe[]
  query: string
}

export function RecipeBrowser({ home, recipes, query }: RecipeBrowserProps) {
  const [meal, setMeal] = useState<MealFilter>('all')
  const [sort, setSort] = useState<SortOption>('newest')

  const filteredRecipes = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase()
    return [...recipes]
      .filter((recipe) => meal === 'all' || recipe.mealType === meal)
      .filter(
        (recipe) =>
          !normalizedQuery ||
          `${recipe.title} ${recipe.summary}`.toLocaleLowerCase().includes(normalizedQuery),
      )
      .sort((first, second) => {
        if (sort === 'quickest') {
          return first.cookingMinutes - second.cookingMinutes
        }
        if (sort === 'title') {
          return first.title.localeCompare(second.title)
        }
        const dateOrder = (first.publishedAt ?? '').localeCompare(second.publishedAt ?? '')
        return sort === 'oldest' ? dateOrder : -dateOrder
      })
  }, [meal, query, recipes, sort])

  const mealFilterLabel = home.mealFilters

  return (
    <ContentListing
      id="all-recipes"
      heading={home.recipeListing.heading}
      filters={
        <FormField legend={mealFilterLabel.label}>
          <RadioGroup
            layout="inline"
            variant="button"
            options={mealOptions.map(([value, labelKey]) => ({
              value,
              label: mealFilterLabel[labelKey],
            }))}
            value={meal}
            onValueChange={setMeal}
          />
        </FormField>
      }
      status={
        filteredRecipes.length === 1
          ? home.recipeListing.countSingularTemplate.replace('{count}', '1')
          : home.recipeListing.countPluralTemplate.replace(
              '{count}',
              String(filteredRecipes.length),
            )
      }
      sortLabel={home.sorting.label}
      sortControl={
        <Select
          value={sort}
          onValueChange={(value) => {
            if (value) {
              setSort(value as SortOption)
            }
          }}
        >
          <SelectTrigger aria-label={home.sorting.label} width="standard">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">{home.sorting.newestLabel}</SelectItem>
            <SelectItem value="oldest">{home.sorting.oldestLabel}</SelectItem>
            <SelectItem value="quickest">{home.sorting.quickestLabel}</SelectItem>
            <SelectItem value="title">{home.sorting.titleLabel}</SelectItem>
          </SelectContent>
        </Select>
      }
      items={filteredRecipes.map((recipe) => ({
        id: recipe.id,
        anchorId: `recipe-${recipe.slug}`,
        metadata: `${recipe.mealType} · ${recipe.cookingMinutes} min`,
        heading: recipe.title,
        description: recipe.summary,
        href: `/recipes/${recipe.slug}`,
        linkLabel: home.recipeListing.readRecipeLabel,
      }))}
      emptyMessage={home.recipeListing.emptyMessage}
    />
  )
}
