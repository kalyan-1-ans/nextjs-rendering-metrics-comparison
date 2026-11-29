import type { ReactNode } from 'react'
import type { RecipeTeaserProps } from '../content/recipe-teaser'
import { HeadingBase as Heading } from './heading-base'
import { TextBase as Text } from './text-base'

type RecipeTeaserContentProps = Pick<
  RecipeTeaserProps,
  'eyebrow' | 'heading' | 'headingAs' | 'description' | 'metadata'
> & {
  card?: boolean
  children: ReactNode
}

export function RecipeTeaserContent({
  eyebrow,
  heading,
  headingAs = 'h2',
  description,
  metadata,
  card = false,
  children,
}: RecipeTeaserContentProps) {
  return (
    <>
      <Text
        variant="eyebrow"
        tone="accent"
        className="text-[11px] leading-[18px] font-normal tracking-normal"
      >
        {eyebrow}
      </Text>
      <div className="flex w-full flex-col gap-2">
        <Heading
          as={headingAs}
          className={
            card
              ? 'min-h-14 text-[22px] leading-7 text-wrap whitespace-pre-line'
              : 'text-hero text-wrap whitespace-pre-line'
          }
        >
          {heading}
        </Heading>
        <Text
          tone="muted"
          className={
            card
              ? 'text-sm leading-6 whitespace-pre-line'
              : 'max-w-md text-base leading-[1.625] whitespace-pre-line'
          }
        >
          {description}
        </Text>
      </div>
      <div
        className={
          card ? 'mt-auto flex flex-col items-start gap-6 pt-6' : 'flex flex-col items-start gap-3'
        }
      >
        {metadata ? (
          <Text variant="caption" tone="muted" className="text-xs whitespace-pre-line">
            {metadata}
          </Text>
        ) : null}
        {children}
      </div>
    </>
  )
}

export function RecipeTeaserLinkLabel({ children }: { children: string }) {
  return (
    <>
      {children.replace(/\s*→\s*$/u, '')} <span aria-hidden="true">→</span>
    </>
  )
}
