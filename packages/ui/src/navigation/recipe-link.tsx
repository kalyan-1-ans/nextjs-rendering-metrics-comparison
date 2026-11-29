import type { TextLinkProps } from './text-link'

export type RecipeLinkProps = Omit<TextLinkProps, 'children' | 'title'> & {
  title: string
  metadata: string
}

export function RecipeLink({
  title,
  metadata,
  linkComponent: Link = 'a',
  ...props
}: RecipeLinkProps) {
  return (
    <Link
      data-slot="recipe-link"
      className="flex flex-col gap-2 border-b border-border px-5 pt-3 pb-5 break-words no-underline last:border-b-0 hover:bg-accent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring data-highlighted:bg-accent"
      {...props}
    >
      <span className="font-serif text-[22px] leading-7 text-foreground">{title}</span>
      <span className="block text-sm leading-5 text-muted-foreground first-letter:uppercase">
        {metadata}
      </span>
    </Link>
  )
}
