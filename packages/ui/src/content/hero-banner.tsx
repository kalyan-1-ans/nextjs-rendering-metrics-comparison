import { ContentContainer } from '../layout/content-container'
import { HeadingBase as Heading } from '../lib/heading-base'
import { TextBase as Text } from '../lib/text-base'

export type HeroBannerProps = {
  eyebrow: string
  heading: string
  description: string
}

export function HeroBanner({ eyebrow, heading, description }: HeroBannerProps) {
  return (
    <ContentContainer as="section">
      <div className="flex flex-col items-start gap-5 break-words bg-primary px-6 py-8 text-primary-foreground sm:px-11 sm:py-12">
        <Text
          variant="eyebrow"
          className="w-full text-[11px] leading-[18px] font-normal tracking-[0.12em] text-primary-foreground"
        >
          {eyebrow}
        </Text>
        <Heading as="h1" size="hero" className="w-full whitespace-pre-line text-primary-foreground">
          {heading}
        </Heading>
        <Text className="w-full text-base leading-[1.65] whitespace-pre-line text-primary-foreground">
          {description}
        </Text>
      </div>
    </ContentContainer>
  )
}
