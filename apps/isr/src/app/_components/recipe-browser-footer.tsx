import { Button } from '@small-bites/ui/forms/button'
import { Stack } from '@small-bites/ui/layout/stack'
import { Text } from '@small-bites/ui/typography/text'

type RecipeBrowserFooterProps = {
  progressMessage: string
  loadMoreLabel: string
  hasNextPage: boolean
  isLoading: boolean
  onLoadMore: () => void
}

export function RecipeBrowserFooter({
  progressMessage,
  loadMoreLabel,
  onLoadMore,
  hasNextPage,
  isLoading
}: RecipeBrowserFooterProps) {
  return (
    <Stack direction="row" align="center" justify="between" gap="controls">
      <Text variant="caption" tone="muted">
        {progressMessage}
      </Text>
      {hasNextPage && (
        <Button variant="outline" onClick={onLoadMore} loading={isLoading}>
          {loadMoreLabel}
        </Button>
      )}
    </Stack>
  )
}
