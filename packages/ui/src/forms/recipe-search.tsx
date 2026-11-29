'use client'

import { useId } from 'react'
import { Autocomplete } from '@base-ui/react/autocomplete'
import { FormField } from './form-field'
import { SearchInputBase, type SearchInputBaseProps } from '../lib/search-input-base'
import { Skeleton } from '../feedback/skeleton'
import { TextBase as Text } from '../lib/text-base'
import { RecipeLink, type RecipeLinkProps } from '../navigation/recipe-link'

export type RecipeSearchItem = Pick<RecipeLinkProps, 'title' | 'href' | 'metadata'>

export type RecipeSearchProps = Omit<SearchInputBaseProps, 'children'> &
  Pick<RecipeLinkProps, 'linkComponent'> & {
    onValueChange: (value: string) => void
    label: string
    items: readonly RecipeSearchItem[]
    suggestionsLabel: string
    formatSuggestionCount: (count: number) => string
    loading?: boolean
    loadingMessage: string
    emptyMessage: string
    emptyDescription?: string
    open?: boolean
    onOpenChange?: (open: boolean) => void
  }

export function RecipeSearch({
  label,
  items,
  suggestionsLabel,
  formatSuggestionCount,
  loading = false,
  loadingMessage,
  emptyMessage,
  emptyDescription,
  value,
  onValueChange,
  open,
  onOpenChange,
  linkComponent,
  disabled,
  readOnly,
  name,
  form,
  required,
  id,
  ...inputProps
}: RecipeSearchProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <FormField label={label} htmlFor={inputId}>
      <Autocomplete.Root
        items={loading ? [] : items}
        itemToStringValue={(item) => item.title}
        filter={null}
        value={value}
        onValueChange={onValueChange}
        open={open}
        onOpenChange={onOpenChange}
        disabled={disabled}
        readOnly={readOnly}
        name={name}
        form={form}
        required={required}
        openOnInputClick
      >
        <Autocomplete.InputGroup>
          <Autocomplete.Input
            id={inputId}
            render={(renderProps) => {
              // Autocomplete supplies a string value; its generic render type omits it.
              const resolvedInputProps = renderProps as typeof renderProps & { value: string }
              return <SearchInputBase {...resolvedInputProps} />
            }}
            {...inputProps}
          />
        </Autocomplete.InputGroup>
        <Autocomplete.Portal>
          <Autocomplete.Positioner
            side="bottom"
            sideOffset={8}
            align="start"
            collisionAvoidance={{ side: 'none', align: 'shift' }}
            className="z-50"
          >
            <Autocomplete.Popup
              data-slot="recipe-search-popup"
              className="max-h-(--available-height) w-(--anchor-width) overflow-y-auto border border-border bg-popover text-popover-foreground data-empty:min-h-32"
            >
              <Autocomplete.Status className="px-5 not-empty:pt-5">
                {loading ? (
                  <Text>{loadingMessage}</Text>
                ) : items.length > 0 ? (
                  <Text
                    variant="eyebrow"
                    tone="accent"
                    className="text-[11px] leading-[18px] font-normal tracking-normal"
                  >
                    {formatSuggestionCount(items.length)}
                  </Text>
                ) : null}
              </Autocomplete.Status>
              {loading ? (
                <div className="flex flex-col gap-3 px-5 pt-3 pb-5">
                  <Skeleton variant="heading" />
                  <Skeleton width="half" />
                </div>
              ) : null}
              <Autocomplete.Empty className="px-5 not-empty:py-5">
                {!loading ? (
                  <div className="flex flex-col gap-2">
                    <Text>{emptyMessage}</Text>
                    {emptyDescription ? <Text tone="muted">{emptyDescription}</Text> : null}
                  </div>
                ) : null}
              </Autocomplete.Empty>
              <Autocomplete.List aria-label={suggestionsLabel} aria-busy={loading}>
                {(item: RecipeSearchItem) => (
                  <Autocomplete.Item
                    key={item.href}
                    value={item}
                    render={<RecipeLink {...item} linkComponent={linkComponent} />}
                  />
                )}
              </Autocomplete.List>
            </Autocomplete.Popup>
          </Autocomplete.Positioner>
        </Autocomplete.Portal>
      </Autocomplete.Root>
    </FormField>
  )
}
