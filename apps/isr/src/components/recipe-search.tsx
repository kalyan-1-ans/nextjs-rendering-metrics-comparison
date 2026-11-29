'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { RecipeSearch as RecipeSearchField } from '@small-bites/ui/forms/recipe-search'
import type { getHomeContent, HomeRecipe } from '@small-bites/cms-data'

type RecipeSearchProps = {
  copy: Awaited<ReturnType<typeof getHomeContent>>['search']
  recipes: HomeRecipe[]
}

export function RecipeSearch({ copy, recipes }: RecipeSearchProps) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const normalizedQuery = query.trim().toLocaleLowerCase()
  const suggestions = useMemo(
    () =>
      recipes
        .filter((recipe) =>
          `${recipe.title} ${recipe.summary}`.toLocaleLowerCase().includes(normalizedQuery),
        )
        .map((recipe) => ({
          title: recipe.title,
          href: `/recipes/${recipe.slug}`,
          metadata: `${recipe.mealType} · ${recipe.cookingMinutes} min`,
        })),
    [normalizedQuery, recipes],
  )

  return (
    <RecipeSearchField
      label={copy.label}
      id="search-recipes"
      placeholder={copy.placeholder}
      value={query}
      onValueChange={setQuery}
      items={suggestions}
      suggestionsLabel={copy.suggestionsLabel}
      formatSuggestionCount={(count) => `${copy.suggestionsLabel} (${count})`}
      loadingMessage={copy.loadingMessage}
      emptyMessage={copy.emptyMessage}
      open={open && normalizedQuery.length > 0}
      onOpenChange={setOpen}
      linkComponent={Link}
    />
  )
}
