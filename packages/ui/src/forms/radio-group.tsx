'use client'

import { Radio as RadioPrimitive } from '@base-ui/react/radio'
import { RadioGroup as RadioGroupPrimitive } from '@base-ui/react/radio-group'
import { cva, type VariantProps } from 'class-variance-authority'
import { mergeClassNames } from '#lib/utils'

const radioGroupVariants = cva('', {
  variants: {
    layout: {
      stacked: 'grid w-full justify-items-start gap-4',
      inline: 'flex flex-wrap gap-2',
    },
  },
  defaultVariants: { layout: 'stacked' },
})

const radioVariants = cva('', {
  variants: {
    variant: {
      default:
        'group/radio-group-item peer relative flex aspect-square size-4 shrink-0 rounded-full border border-input outline-none after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background data-disabled:cursor-not-allowed data-disabled:opacity-50 aria-invalid:border-destructive data-invalid:border-destructive dark:bg-input/30 data-checked:border-primary data-checked:aria-invalid:border-destructive data-checked:data-invalid:border-destructive data-checked:bg-primary data-checked:text-primary-foreground dark:data-checked:bg-primary',
      button:
        'inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-background px-5 py-2 text-sm font-medium whitespace-nowrap text-foreground transition-colors outline-none select-none hover:bg-muted focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background data-disabled:cursor-not-allowed data-disabled:opacity-50 data-checked:border-primary data-checked:aria-invalid:border-destructive data-checked:data-invalid:border-destructive data-checked:bg-primary data-checked:text-primary-foreground aria-invalid:border-destructive data-invalid:border-destructive',
    },
  },
  defaultVariants: { variant: 'default' },
})

export type RadioGroupProps<Value = string> = Omit<RadioGroupPrimitive.Props<Value>, 'readOnly'> &
  VariantProps<typeof radioGroupVariants>
export type RadioProps<Value = string> = Omit<RadioPrimitive.Root.Props<Value>, 'readOnly'> &
  VariantProps<typeof radioVariants>

function RadioGroup<Value>({ className, layout = 'stacked', ...props }: RadioGroupProps<Value>) {
  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      data-layout={layout}
      className={mergeClassNames(radioGroupVariants({ layout }), className)}
      {...props}
    />
  )
}

function RadioGroupItem<Value>({
  className,
  children,
  variant = 'default',
  ...props
}: RadioProps<Value>) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      data-variant={variant}
      className={mergeClassNames(radioVariants({ variant }), className)}
      {...props}
    >
      {variant === 'button' ? (
        children
      ) : (
        <RadioPrimitive.Indicator
          data-slot="radio-group-indicator"
          className="flex size-4 items-center justify-center"
        >
          <span className="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-foreground" />
        </RadioPrimitive.Indicator>
      )}
    </RadioPrimitive.Root>
  )
}

export { RadioGroup, RadioGroupItem }
