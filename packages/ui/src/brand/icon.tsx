import type { LucideIcon, LucideProps } from 'lucide-react'

export type IconProps = Omit<LucideProps, 'className'> & { icon: LucideIcon; label?: string }

export function Icon({ icon: Glyph, label, ...props }: IconProps) {
  return (
    <Glyph
      aria-hidden={label ? undefined : true}
      role={label ? 'img' : undefined}
      aria-label={label}
      className="size-4 shrink-0"
      {...props}
    />
  )
}
