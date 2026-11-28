'use client'

import { useEffect, useRef, useState, type ComponentProps } from 'react'
import { SearchIcon, XIcon } from 'lucide-react'
import { TextInput } from './text-input'
import { IconButton } from './icon-button'
import { cn } from '#lib/utils'

export type SearchInputProps = Omit<ComponentProps<typeof TextInput>, 'type'> & {
  onValueChange?: (value: string) => void
  clearLabel?: string
}

export function SearchInput({
  value,
  defaultValue,
  onValueChange,
  onChange,
  clearLabel = 'Clear search',
  className,
  ref,
  disabled,
  readOnly,
  form,
  ...props
}: SearchInputProps) {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [uncontrolledValue, setUncontrolledValue] = useState(() => String(defaultValue ?? ''))
  const isControlled = value !== undefined
  const currentValue = isControlled ? String(value) : uncontrolledValue

  useEffect(() => {
    if (isControlled) {
      return
    }
    const input = inputRef.current!
    // Native default-value updates and form resets do not emit change events.
    setUncontrolledValue(input.value)
    const ownerForm = input.form
    let resetFrame = 0
    function handleReset(event: Event) {
      cancelAnimationFrame(resetFrame)
      resetFrame = requestAnimationFrame(() => {
        if (!event.defaultPrevented) {
          setUncontrolledValue(input.value)
        }
      })
    }
    ownerForm?.addEventListener('reset', handleReset)
    return () => {
      cancelAnimationFrame(resetFrame)
      ownerForm?.removeEventListener('reset', handleReset)
    }
  }, [isControlled, defaultValue, form])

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
        defaultValue={defaultValue}
        form={form}
        disabled={disabled}
        readOnly={readOnly}
        className={cn('pr-12 pl-10 [&::-webkit-search-cancel-button]:appearance-none', className)}
        onChange={(event) => {
          const nextValue = event.currentTarget.value
          if (!isControlled) {
            setUncontrolledValue(nextValue)
          }
          onChange?.(event)
          onValueChange?.(nextValue)
        }}
      />
      {currentValue && !disabled && !readOnly ? (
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
