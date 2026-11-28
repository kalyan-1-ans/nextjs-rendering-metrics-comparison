'use client'

import { ContentContainer } from '@small-bites/ui/layout/content-container'
import { Stack } from '@small-bites/ui/layout/stack'
import { Label } from '@small-bites/ui/forms/label'
import { SearchInput } from '@small-bites/ui/forms/search-input'

type RecipeSearchProps = {
  label: string
  placeholder: string
  value: string
  onValueChange: (value: string) => void
}

export function RecipeSearch({ label, placeholder, value, onValueChange }: RecipeSearchProps) {
  return (
    <ContentContainer width="wide">
      <Stack as="section" aria-labelledby="search-recipes-label" gap="compact">
        <Label id="search-recipes-label" htmlFor="search-recipes">
          {label}
        </Label>
        <SearchInput
          id="search-recipes"
          aria-labelledby="search-recipes-label"
          placeholder={placeholder}
          value={value}
          onValueChange={onValueChange}
        />
      </Stack>
    </ContentContainer>
  )
}
