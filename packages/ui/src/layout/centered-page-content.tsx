import type { PageContentProps } from './page-content'
import { ContentContainerBase as ContentContainer } from '../lib/content-container-base'
import { PageTimestamps } from '../data-display/page-timestamps'

export type CenteredPageContentProps = PageContentProps

export function CenteredPageContent({
  children,
  createdAt,
  updatedAt,
  serverRenderedAt,
  timestampLabels,
  ...props
}: CenteredPageContentProps) {
  return (
    <ContentContainer className="flex min-h-svh flex-col pb-6" {...props}>
      <div className="flex flex-1 flex-col items-center justify-center gap-8 py-8 sm:gap-16 sm:py-16">
        {children}
      </div>
      <div className="flex justify-center [&>dl]:justify-center">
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
      </div>
    </ContentContainer>
  )
}
