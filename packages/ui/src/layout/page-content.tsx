import type { ContentContainerProps } from './content-container'
import { ContentContainerBase as ContentContainer } from '../lib/content-container-base'
import { PageTimestamps, type PageTimestampsProps } from '../data-display/page-timestamps'

export type PageContentProps = ContentContainerProps &
  Pick<PageTimestampsProps, 'createdAt' | 'updatedAt'> & {
    serverRenderedAt: string
    timestampLabels?: {
      createdLabel: string
      updatedLabel: string
      renderedLabel: string
    }
  }

export function PageContent({
  children,
  createdAt,
  updatedAt,
  serverRenderedAt,
  timestampLabels,
  ...props
}: PageContentProps) {
  return (
    <ContentContainer className="pb-6" {...props}>
      <div className="flex min-h-[35.25rem] flex-col gap-6 pt-8 pb-10 sm:min-h-[46.5rem] sm:gap-9.5 sm:pt-15 sm:pb-16">
        {children}
      </div>
      <PageTimestamps
        createdAt={createdAt}
        updatedAt={updatedAt}
        serverRenderedAt={serverRenderedAt}
        labels={
          timestampLabels && {
            created: timestampLabels.createdLabel,
            updated: timestampLabels.updatedLabel,
            rendered: timestampLabels.renderedLabel,
          }
        }
      />
    </ContentContainer>
  )
}
