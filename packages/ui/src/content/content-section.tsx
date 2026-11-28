import type { ComponentProps } from 'react'
import { Heading } from '../typography/heading'
import { Text } from '../typography/text'
import { cn } from '#lib/utils'

export type ContentSectionData = {
  heading: string
  paragraphs: readonly { text: string; id?: string | null }[]
}

type ContentSectionContent =
  | { section: ContentSectionData; heading?: never; paragraphs?: never }
  | { section?: never; heading: string; paragraphs: readonly string[] }

export type ContentSectionProps = Omit<ComponentProps<'section'>, 'children'> &
  ContentSectionContent

export function ContentSection({
  section,
  heading,
  paragraphs,
  className,
  ...props
}: ContentSectionProps) {
  const content: ContentSectionData = section ?? {
    heading,
    paragraphs: paragraphs.map((text) => ({ text })),
  }
  return (
    <section className={cn('flex flex-col gap-3 break-words', className)} {...props}>
      <Heading
        as="h2"
        className="text-[22px] leading-7 text-wrap sm:text-section sm:leading-[1.25]"
      >
        {content.heading}
      </Heading>
      {content.paragraphs.map((paragraph, index) => (
        <Text
          key={paragraph.id ?? index}
          className="text-base leading-[1.625] whitespace-pre-line text-prose-foreground sm:leading-[1.65]"
        >
          {paragraph.text}
        </Text>
      ))}
    </section>
  )
}
