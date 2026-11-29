import type { ComponentProps } from 'react'
import { RecipeTeaserContent, RecipeTeaserLinkLabel } from '../lib/recipe-teaser-content'
import { TextLink, type TextLinkProps } from '../navigation/text-link'
import type { HeadingProps } from '../typography/heading'

export type RecipeTeaserProps = Omit<ComponentProps<'article'>, 'children' | 'className'> &
  Pick<TextLinkProps, 'href' | 'linkComponent'> & {
    eyebrow: string
    heading: string
    headingAs?: HeadingProps['as']
    description: string
    metadata?: string
    linkLabel: string
  }

export function RecipeTeaser({
  eyebrow,
  heading,
  headingAs = 'h2',
  description,
  metadata,
  href,
  linkLabel,
  linkComponent,
  ...props
}: RecipeTeaserProps) {
  return (
    <article className="flex flex-col items-start gap-3 border-t pt-6 break-words" {...props}>
      <RecipeTeaserContent
        eyebrow={eyebrow}
        heading={heading}
        headingAs={headingAs}
        description={description}
        metadata={metadata}
      >
        <TextLink href={href} linkComponent={linkComponent}>
          <RecipeTeaserLinkLabel>{linkLabel}</RecipeTeaserLinkLabel>
        </TextLink>
      </RecipeTeaserContent>
    </article>
  )
}
