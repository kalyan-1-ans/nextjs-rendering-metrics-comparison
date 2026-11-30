import { ContentContainer } from '@small-bites/ui/layout/content-container'
import { Stack } from '@small-bites/ui/layout/stack'
import { Skeleton } from '@small-bites/ui/feedback/skeleton'

export function PageLoading({ as }: { as?: 'main' }) {
  return (
    <ContentContainer as={as} aria-busy="true" aria-label="Loading page">
      <Stack gap="md" padding="panel">
        <Skeleton variant="heading" />
        <Skeleton />
        <Skeleton width="half" />
      </Stack>
    </ContentContainer>
  )
}
