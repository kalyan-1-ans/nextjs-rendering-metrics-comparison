import type { ComponentProps } from 'react'

export function Divider(props: Omit<ComponentProps<'hr'>, 'className'>) {
  return <hr className="w-full border-0 border-t border-border" {...props} />
}
