'use client'

import { useEffect, useState, useTransition } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import type { HomePage } from '@small-bites/cms-types'
import { RecipeSearch, type RecipeSearchItem } from '@small-bites/ui/forms/recipe-search'

type Props = {
  copy: HomePage['search']
  query: string
  items: RecipeSearchItem[]
  isError: boolean
}

export function RecipeSearchControl({ copy, query, items, isError }: Props) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [value, setValue] = useState(query)
  const [open, setOpen] = useState(false)
  const [isPending, startTransition] = useTransition()
  const trimmedValue = value.trim()
  const nextQuery = trimmedValue.length >= 2 ? trimmedValue : ''

  useEffect(() => {
    if (nextQuery === query) {
      return
    }
    const timeout = setTimeout(() => {
      const params = new URLSearchParams(searchParams)
      if (nextQuery) {
        params.set('q', nextQuery)
      } else {
        params.delete('q')
      }
      startTransition(() => router.replace(`/?${params}`, { scroll: false }))
    }, 300)
    return () => clearTimeout(timeout)
  }, [nextQuery, query, router, searchParams])

  useEffect(() => {
    function onPopState() {
      setValue(new URLSearchParams(window.location.search).get('q') ?? '')
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  return (
    <RecipeSearch
      label={copy.label}
      id="search-recipes"
      placeholder={copy.placeholder}
      value={value}
      onValueChange={setValue}
      items={items}
      suggestionsLabel={copy.suggestionsLabel}
      formatSuggestionCount={(count) => `${copy.suggestionsLabel} (${count})`}
      loadingMessage={copy.loadingMessage}
      loading={isPending || nextQuery !== query}
      emptyMessage={isError ? copy.errorMessage : copy.emptyMessage}
      open={open && trimmedValue.length >= 2}
      onOpenChange={setOpen}
      linkComponent={Link}
    />
  )
}
