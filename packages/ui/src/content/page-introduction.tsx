import type { ComponentProps } from 'react'
import { HeadingBase as Heading } from '../lib/heading-base'
import { TextBase as Text } from '../lib/text-base'

export type PageIntroductionProps = Omit<ComponentProps<'header'>, 'className'> & {
  eyebrow: string
  heading: string
  description: string
}

export function PageIntroduction({
  eyebrow,
  heading,
  description,
  ...props
}: PageIntroductionProps) {
  return (
    <header className="flex flex-col gap-4.5 break-words" {...props}>
      <Text
        variant="eyebrow"
        tone="accent"
        className="text-[11px] leading-[18px] font-normal tracking-normal"
      >
        {eyebrow}
      </Text>
      <Heading as="h1" size="page" className="whitespace-pre-line">
        {heading}
      </Heading>
      <Text
        tone="muted"
        className="text-base leading-[1.625] whitespace-pre-line sm:text-body sm:leading-[1.65]"
      >
        {description}
      </Text>
    </header>
  )
}
