import { Button } from '@small-bites/ui/forms/button'
import { Stack } from '@small-bites/ui/layout/stack'
import { Text } from '@small-bites/ui/typography/text'

type RecipeBrowserFooterProps = {
  progressMessage: string
  loadMoreLabel: string
  hasNextPage: boolean
  onLoadMore: () => void
}

export function RecipeBrowserFooter({
  progressMessage,
  loadMoreLabel,
  onLoadMore,
  hasNextPage,
}: RecipeBrowserFooterProps) {
  return (
    <Stack direction="row" align="center" justify="between" gap="controls">
      <Text variant="caption" tone="muted">
        {progressMessage}
      </Text>
      {hasNextPage && (
        <Button variant="outline" onClick={onLoadMore}>
          {loadMoreLabel}
        </Button>
      )}
    </Stack>
  )
}
