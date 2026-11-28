import type { ComponentProps } from 'react'
import { HeadingBase as Heading } from '../lib/heading-base'
import { TextBase as Text } from '../lib/text-base'

export type ContentSectionData = {
  heading: string
  paragraphs: readonly { text: string; id?: string | null }[]
}

type ContentSectionContent =
  | { section: ContentSectionData; heading?: never; paragraphs?: never }
  | { section?: never; heading: string; paragraphs: readonly string[] }

export type ContentSectionProps = Omit<ComponentProps<'section'>, 'children' | 'className'> &
  ContentSectionContent

export function ContentSection({ section, heading, paragraphs, ...props }: ContentSectionProps) {
  const content: ContentSectionData = section ?? {
    heading,
    paragraphs: paragraphs.map((text) => ({ text })),
  }
  return (
    <section className="flex flex-col gap-3 break-words" {...props}>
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
