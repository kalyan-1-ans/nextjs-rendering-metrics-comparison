import type { ComponentProps } from 'react'
import brandIcon from '../assets/brand/icon.svg'

// Vite imports SVGs as URLs; Next.js may return static-image metadata.
const source = typeof brandIcon === 'string' ? brandIcon : (brandIcon as { src: string }).src

export type BrandIconProps = Omit<ComponentProps<'img'>, 'src' | 'className'>

export function BrandIcon({
  alt = 'Small Bites',
  width = 48,
  height = 48,
  ...props
}: BrandIconProps) {
  return (
    <img src={source} alt={alt} width={width} height={height} className="shrink-0" {...props} />
  )
}
