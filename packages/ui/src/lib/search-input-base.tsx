'use client'

import { useRef, type ComponentProps } from 'react'
import { SearchIcon, XIcon } from 'lucide-react'
import { TextInputBase as TextInput } from './text-input-base'
import { IconButtonBase as IconButton } from './icon-button-base'

export type SearchInputBaseProps = Omit<
  ComponentProps<'input'>,
  'type' | 'className' | 'value' | 'defaultValue'
> & {
  value: string
  clearLabel?: string
}

export function SearchInputBase({
  value,
  clearLabel = 'Clear search',
  ref,
  disabled,
  readOnly,
  ...props
}: SearchInputBaseProps) {
  const inputRef = useRef<HTMLInputElement | null>(null)

  return (
    <div className="relative w-full">
      <SearchIcon
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <TextInput
        {...props}
        ref={(node) => {
          inputRef.current = node
          if (typeof ref === 'function') {
            return ref(node)
          }
          if (ref) {
            ref.current = node
          }
        }}
        type="search"
        value={value}
        disabled={disabled}
        readOnly={readOnly}
        className="pr-12 pl-10 [&::-webkit-search-cancel-button]:appearance-none"
      />
      {value.length > 0 && !disabled && !readOnly ? (
        <IconButton
          aria-label={clearLabel}
          variant="ghost"
          className="absolute top-1/2 right-0 size-11 -translate-y-1/2"
          onClick={() => {
            const input = inputRef.current!
            // Use the native editing API so React receives the usual input/change event.
            input.setRangeText('', 0, input.value.length, 'start')
            input.dispatchEvent(new Event('input', { bubbles: true }))
            input.focus()
          }}
        >
          <XIcon aria-hidden="true" className="size-4" />
        </IconButton>
      ) : null}
    </div>
  )
}
