import type { ComponentProps } from 'react'
import { HeadingBase as Heading } from '../lib/heading-base'
import { TextBase as Text } from '../lib/text-base'
import { TextLink, type TextLinkProps } from '../navigation/text-link'
import type { HeadingProps } from '../typography/heading'

export type RecipeTeaserProps = Omit<ComponentProps<'article'>, 'children' | 'className'> &
  Pick<TextLinkProps, 'href' | 'linkComponent'> & {
    eyebrow: string
    heading: string
    headingAs?: HeadingProps['as']
    description: string
    linkLabel: string
  }

export function RecipeTeaser({
  eyebrow,
  heading,
  headingAs = 'h2',
  description,
  href,
  linkLabel,
  linkComponent,
  ...props
}: RecipeTeaserProps) {
  return (
    <article className="flex flex-col items-start gap-3 border-t pt-6 break-words" {...props}>
      <Text
        variant="eyebrow"
        tone="accent"
        className="text-[11px] leading-[18px] font-normal tracking-normal"
      >
        {eyebrow}
      </Text>
      <div className="flex w-full flex-col gap-2">
        <Heading as={headingAs} className="text-hero text-wrap whitespace-pre-line">
          {heading}
        </Heading>
        <Text tone="muted" className="max-w-md text-base leading-[1.625] whitespace-pre-line">
          {description}
        </Text>
      </div>
      <TextLink href={href} linkComponent={linkComponent}>
        {linkLabel.replace(/\s*→\s*$/u, '')} <span aria-hidden="true">→</span>
      </TextLink>
    </article>
  )
}
