import type { RecipeTeaserProps } from '../content/recipe-teaser'
import { RecipeTeaserContent, RecipeTeaserLinkLabel } from '../lib/recipe-teaser-content'
import type { TextLinkProps } from './text-link'

export type RecipeTeaserLinkProps = Omit<TextLinkProps, 'children'> &
  Pick<
    RecipeTeaserProps,
    'eyebrow' | 'heading' | 'headingAs' | 'description' | 'metadata' | 'linkLabel'
  >

export function RecipeTeaserLink({
  eyebrow,
  heading,
  headingAs = 'h3',
  description,
  metadata,
  linkLabel,
  linkComponent: Link = 'a',
  ...props
}: RecipeTeaserLinkProps) {
  return (
    <Link
      data-slot="recipe-teaser-link"
      className="group/recipe-teaser flex h-full min-h-72 min-w-0 flex-col items-start gap-3 border bg-card p-4 break-words text-card-foreground no-underline transition-colors hover:border-primary hover:bg-accent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
      {...props}
    >
      <RecipeTeaserContent
        eyebrow={eyebrow}
        heading={heading}
        headingAs={headingAs}
        description={description}
        metadata={metadata}
        card
      >
        <span className="text-sm leading-6 text-primary underline-offset-4 group-hover/recipe-teaser:underline">
          <RecipeTeaserLinkLabel>{linkLabel}</RecipeTeaserLinkLabel>
        </span>
      </RecipeTeaserContent>
    </Link>
  )
}
