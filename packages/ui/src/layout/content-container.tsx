import type { ComponentProps } from 'react'
import { ContentContainerBase } from '../lib/content-container-base'

export type ContentContainerProps = Omit<ComponentProps<'div'>, 'className'> & {
  as?: 'div' | 'main' | 'section'
  width?: 'content' | 'wide'
  divider?: boolean
  paddingBlock?: 'none' | 'section'
}

export function ContentContainer(props: ContentContainerProps) {
  return <ContentContainerBase {...props} />
}
