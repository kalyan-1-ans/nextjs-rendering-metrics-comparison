'use client'

import { useState } from 'react'
import { useDebouncedValue } from '@tanstack/react-pacer'
import Link from 'next/link'
import { RecipeSearch } from '@small-bites/ui/forms/recipe-search'
import { useRecipeSearchQuery } from '@/state/recipe'
import type { HomePage } from '@small-bites/cms-types'

type RecipeSearchContainerProps = {
  copy: HomePage['search']
}

export function RecipeSearchContainer({ copy }: RecipeSearchContainerProps) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [debouncedQuery] = useDebouncedValue(query.trim(), { wait: 300 })
  const { suggestions, isFetching, isError, isEnabled } = useRecipeSearchQuery(debouncedQuery)

  return (
    <RecipeSearch
      label={copy.label}
      id="search-recipes"
      placeholder={copy.placeholder}
      value={query}
      onValueChange={setQuery}
      items={suggestions}
      suggestionsLabel={copy.suggestionsLabel}
      formatSuggestionCount={(count) => `${copy.suggestionsLabel} (${count})`}
      loadingMessage={copy.loadingMessage}
      loading={isFetching}
      emptyMessage={isError ? copy.errorMessage : copy.emptyMessage}
      open={open && isEnabled}
      onOpenChange={setOpen}
      linkComponent={Link}
    />
  )
}
