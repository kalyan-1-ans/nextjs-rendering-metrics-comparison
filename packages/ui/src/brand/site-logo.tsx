import type { ComponentProps } from 'react'
import { BrandIcon } from './brand-icon'
import { BrandWordmark } from './brand-wordmark'

export type SiteLogoProps = Omit<ComponentProps<'span'>, 'children' | 'className'> & {
  children?: string
}

export function SiteLogo({ children, ...props }: SiteLogoProps) {
  return (
    <span className="inline-flex items-center gap-3" {...props}>
      <BrandIcon alt="" />
      <BrandWordmark>{children}</BrandWordmark>
    </span>
  )
}
