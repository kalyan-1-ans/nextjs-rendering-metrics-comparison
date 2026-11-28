import { useId, type ComponentProps, type ReactNode } from 'react'
import { ContentContainer } from '@small-bites/ui/layout/content-container'
import { Stack } from '@small-bites/ui/layout/stack'
import { Heading } from '@small-bites/ui/typography/heading'
import { Text } from '@small-bites/ui/typography/text'
import { TextLink } from '@small-bites/ui/navigation/text-link'
import { StatusMessage } from '@small-bites/ui/feedback/status-message'

export type ContentListingItem = {
  id: string | number
  anchorId?: string
  metadata: string
  heading: string
  description: string
  href: string
  linkLabel: string
}

type ContentListingProps = Omit<ComponentProps<'section'>, 'children' | 'className' | 'style'> & {
  heading: string
  filters: ReactNode
  status: string
  sortLabel: string
  sortControl: ReactNode
  items: ContentListingItem[]
  emptyMessage: string
}

export function ContentListing({
  heading,
  filters,
  status,
  sortLabel,
  sortControl,
  items,
  emptyMessage,
  ...props
}: ContentListingProps) {
  const headingId = useId()

  return (
    <ContentContainer width="wide" divider paddingBlock="section">
      <Stack as="section" gap="lg" aria-labelledby={headingId} {...props}>
        <Stack gap="field">
          <Heading id={headingId} size="title">
            {heading}
          </Heading>
          {filters}
          <Stack direction="row" align="center" justify="between" gap="controls">
            <StatusMessage>{status}</StatusMessage>
            <Stack as="label" direction="row" align="center" gap="compact">
              <Text as="span" variant="caption" tone="muted">
                {sortLabel}
              </Text>
              {sortControl}
            </Stack>
          </Stack>
        </Stack>
        {items.length ? (
          <Stack gap="none" divider="top">
            {items.map((item) => (
              <Stack
                as="article"
                id={item.anchorId}
                key={item.id}
                divider="bottom"
                paddingBlock="row"
                gap="compact"
              >
                <Stack gap="xs">
                  <Stack gap="compact">
                    <Text variant="eyebrow" tone="accent">
                      {item.metadata}
                    </Text>
                    <Heading size="title">{item.heading}</Heading>
                  </Stack>
                  <Text tone="muted" measure="wide">
                    {item.description}
                  </Text>
                </Stack>
                <TextLink href={item.href}>{item.linkLabel}</TextLink>
              </Stack>
            ))}
          </Stack>
        ) : (
          <Text tone="muted">{emptyMessage}</Text>
        )}
      </Stack>
    </ContentContainer>
  )
}
