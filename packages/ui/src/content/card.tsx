import type { ComponentProps } from 'react'
import { cva } from 'class-variance-authority'
import type { ResponsiveValue } from '../lib/responsive'

const widthVariants = cva(
  'flex w-full min-w-0 flex-col gap-6 rounded-card border border-border bg-card p-5 text-card-foreground sm:p-8',
  {
    variants: {
      base: { full: 'max-w-none', form: 'max-w-sm' },
      sm: { full: 'sm:max-w-none', form: 'sm:max-w-sm' },
    },
  },
)

export type CardProps = Omit<ComponentProps<'div'>, 'className'> & {
  /** Fills the available width by default. Form width is capped at 24rem. */
  width?: ResponsiveValue<'full' | 'form'>
}

export function Card({ width = 'full', ...props }: CardProps) {
  return (
    <div
      className={widthVariants(typeof width === 'string' ? { base: width } : width)}
      {...props}
    />
  )
}

export function CardHeader(props: Omit<ComponentProps<'div'>, 'className'>) {
  return <div className="flex flex-col items-center gap-2 text-center" {...props} />
}

export function CardContent(props: Omit<ComponentProps<'div'>, 'className'>) {
  return <div className="min-w-0" {...props} />
}

export function CardFooter(props: Omit<ComponentProps<'div'>, 'className'>) {
  return <div className="flex flex-wrap justify-center text-center" {...props} />
}
