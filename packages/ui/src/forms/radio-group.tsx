'use client'

import type { ReactNode } from 'react'
import { Radio as RadioPrimitive } from '@base-ui/react/radio'
import { RadioGroup as RadioGroupPrimitive } from '@base-ui/react/radio-group'
import { cva, type VariantProps } from 'class-variance-authority'
import { mergeClassNames } from '#lib/utils'
import type { ResponsiveValue } from '#lib/responsive'

const radioGroupVariants = cva('', {
  variants: {
    layout: {
      stacked: 'grid w-full justify-items-start gap-3',
      inline: 'flex flex-wrap gap-2',
    },
  },
  defaultVariants: { layout: 'stacked' },
})

const radioVariants = cva('', {
  variants: {
    variant: {
      default:
        'group/radio-group-item inline-flex min-h-14 min-w-0 cursor-pointer items-center gap-4 rounded-xs border border-muted-foreground bg-background px-5 py-3 text-left text-body text-foreground transition-colors outline-none select-none enabled:hover:bg-muted focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background data-disabled:cursor-not-allowed data-disabled:opacity-50 data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground data-checked:enabled:hover:bg-primary aria-invalid:border-destructive data-invalid:border-destructive data-checked:aria-invalid:border-destructive data-checked:data-invalid:border-destructive',
      button:
        'inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center justify-self-start rounded-full border border-border bg-background px-5 py-2 text-sm font-medium whitespace-nowrap text-foreground transition-colors outline-none select-none hover:bg-muted focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background data-disabled:cursor-not-allowed data-disabled:opacity-50 data-checked:border-primary data-checked:aria-invalid:border-destructive data-checked:data-invalid:border-destructive data-checked:bg-primary data-checked:text-primary-foreground aria-invalid:border-destructive data-invalid:border-destructive',
    },
  },
  defaultVariants: { variant: 'default' },
})

const optionWidthVariants = cva('', {
  variants: {
    base: { content: 'w-auto', full: 'w-full' },
    sm: { content: 'sm:w-auto', full: 'sm:w-full' },
  },
})

export type RadioOption<Value = string> = {
  value: Value
  label: ReactNode
  disabled?: boolean
}

export type RadioGroupProps<Value = string> = Omit<RadioGroupPrimitive.Props<Value>, 'children'> &
  VariantProps<typeof radioGroupVariants> &
  VariantProps<typeof radioVariants> & {
    options: readonly RadioOption<Value>[]
    /** Width of each option. Defaults to content width; sm applies from 640px. */
    optionWidth?: ResponsiveValue<'content' | 'full'>
  }

function RadioGroup<Value = string>({
  options,
  className,
  layout = 'stacked',
  variant = 'default',
  optionWidth = 'content',
  ...props
}: RadioGroupProps<Value>) {
  const optionWidthClassName = optionWidthVariants(
    typeof optionWidth === 'string' ? { base: optionWidth } : optionWidth,
  )

  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      data-layout={layout}
      className={mergeClassNames(radioGroupVariants({ layout }), className)}
      {...props}
    >
      {options.map(({ value, label, disabled }) => (
        <RadioPrimitive.Root
          key={String(value)}
          data-slot="radio-group-item"
          data-variant={variant}
          className={radioVariants({ variant, className: optionWidthClassName })}
          value={value}
          disabled={disabled}
        >
          {variant === 'button' ? (
            label
          ) : (
            <>
              <span
                aria-hidden="true"
                className="flex size-5.5 shrink-0 items-center justify-center rounded-full border-2 border-muted-foreground group-data-checked/radio-group-item:border-primary-foreground"
              >
                <RadioPrimitive.Indicator
                  data-slot="radio-group-indicator"
                  className="size-2.5 rounded-full bg-current"
                />
              </span>
              {label}
            </>
          )}
        </RadioPrimitive.Root>
      ))}
    </RadioGroupPrimitive>
  )
}

export { RadioGroup }
