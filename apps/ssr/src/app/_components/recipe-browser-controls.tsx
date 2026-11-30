'use client'

import { useOptimistic, useState, useTransition, type ReactNode } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import type { HomePage } from '@small-bites/cms-types'
import { Button } from '@small-bites/ui/forms/button'
import { FormField } from '@small-bites/ui/forms/form-field'
import { RadioGroup } from '@small-bites/ui/forms/radio-group'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@small-bites/ui/forms/select'
import { RecipeTeaserSkeleton } from '@small-bites/ui/feedback/recipe-teaser-skeleton'
import { StatusMessage } from '@small-bites/ui/feedback/status-message'
import { ContentContainer } from '@small-bites/ui/layout/content-container'
import { Stack } from '@small-bites/ui/layout/stack'
import { Heading } from '@small-bites/ui/typography/heading'
import { Text } from '@small-bites/ui/typography/text'
import type { RecipeFilters } from '@/lib/recipe-filters'

const mealOptions = [
  ['all', 'allLabel'],
  ['breakfast', 'breakfastLabel'],
  ['brunch', 'brunchLabel'],
  ['lunch', 'lunchLabel'],
  ['dinner', 'dinnerLabel'],
  ['snack', 'snackLabel'],
] as const

type Props = {
  copy: HomePage
  filters: RecipeFilters
  totalDocs: number
  shown: number
  hasNextPage: boolean
  children: ReactNode
}

export function RecipeBrowserControls({
  copy,
  filters,
  totalDocs,
  shown,
  hasNextPage,
  children,
}: Props) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isPending, startTransition] = useTransition()
  const [loadingMore, setLoadingMore] = useState(false)
  const [selection, updateSelection] = useOptimistic(
    filters,
    (current, change: Partial<RecipeFilters>) => ({ ...current, ...change }),
  )
  const listing = copy.recipeListing
  const countMessage = (
    totalDocs === 1 ? listing.countSingularTemplate : listing.countPluralTemplate
  ).replace('{count}', String(totalDocs))
  const progressMessage = listing.progressTemplate
    .replace('{shown}', String(shown))
    .replace('{total}', String(totalDocs))

  function navigate(change: Partial<RecipeFilters>, more = false) {
    setLoadingMore(more)
    startTransition(() => {
      updateSelection(change)
      const next = { ...selection, ...change }
      const params = new URLSearchParams(searchParams)
      params.set('mealType', next.mealType)
      params.set('sort', next.sort)
      params.set('page', String(next.page))
      router.replace(`/?${params}`, { scroll: false })
    })
  }

  return (
    <ContentContainer width="wide" divider paddingBlock="section">
      <Stack as="section" gap="lg" aria-busy={isPending || undefined}>
        <Stack gap="field">
          <Heading size="title">{listing.heading}</Heading>
          <Stack gap="field">
            <FormField legend={copy.mealFilters.label}>
              <RadioGroup
                layout="inline"
                variant="button"
                options={mealOptions.map(([value, label]) => ({
                  value,
                  label: copy.mealFilters[label],
                }))}
                value={selection.mealType}
                onValueChange={(mealType) =>
                  navigate({ mealType: mealType as RecipeFilters['mealType'], page: 1 })
                }
              />
            </FormField>
            <Stack direction="row" align="center" justify="between" gap="controls">
              <StatusMessage>{isPending && !loadingMore ? '' : countMessage}</StatusMessage>
              <Stack as="label" direction="row" align="center" gap="compact">
                <Text as="span" variant="caption" tone="muted">
                  {copy.sorting.label}
                </Text>
                <Select
                  value={selection.sort}
                  onValueChange={(sort) => {
                    if (sort) {
                      navigate({ sort: sort as RecipeFilters['sort'], page: 1 })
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
        </Stack>
        {isPending && !loadingMore ? (
          <Stack gap="md">
            <RecipeTeaserSkeleton />
            <RecipeTeaserSkeleton />
          </Stack>
        ) : (
          children
        )}
        {shown > 0 && (!isPending || loadingMore) ? (
          <Stack direction="row" align="center" justify="between" gap="controls">
            <Text variant="caption" tone="muted">
              {progressMessage}
            </Text>
            {hasNextPage ? (
              <Button
                variant="outline"
                loading={isPending && loadingMore}
                onClick={() => navigate({ page: selection.page + 1 }, true)}
              >
                {listing.loadMoreLabel}
              </Button>
            ) : null}
          </Stack>
        ) : null}
      </Stack>
    </ContentContainer>
  )
}
