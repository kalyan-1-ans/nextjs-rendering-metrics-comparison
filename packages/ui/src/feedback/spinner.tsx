import { Loader2Icon } from 'lucide-react'

function Spinner(props: Omit<React.ComponentProps<'svg'>, 'className'>) {
  return (
    <Loader2Icon
      data-slot="spinner"
      // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- This SVG loading indicator uses status semantics; output cannot replace the SVG.
      role="status"
      aria-label="Loading"
      className="size-4 animate-spin"
      {...props}
    />
  )
}

export { Spinner }
