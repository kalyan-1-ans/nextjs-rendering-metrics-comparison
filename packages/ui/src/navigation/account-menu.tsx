'use client'

import type { ComponentProps } from 'react'
import { Menu } from '@base-ui/react/menu'
import { ChevronDownIcon } from 'lucide-react'
import { Icon } from '../brand/icon'

export type AccountMenuProps = Omit<
  ComponentProps<'button'>,
  'className' | 'children' | 'aria-label' | 'type' | 'disabled'
> & {
  initial: string
  'aria-label': string
  onSignOut: () => void
}

export function AccountMenu({ initial, onSignOut, ...props }: AccountMenuProps) {
  return (
    <Menu.Root>
      <Menu.Trigger
        type="button"
        className="group inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-1 rounded-full"
        {...props}
      >
        <span
          aria-hidden="true"
          className="flex size-6 items-center justify-center rounded-full bg-foreground text-xs text-primary-foreground sm:size-7 sm:text-sm"
        >
          {initial}
        </span>
        <span
          aria-hidden="true"
          className="flex size-5 items-center justify-center rounded-full bg-secondary text-secondary-foreground transition-colors group-hover:bg-border group-data-popup-open:bg-border"
        >
          <Icon icon={ChevronDownIcon} />
        </span>
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner align="end" sideOffset={4} collisionPadding={16}>
          <Menu.Popup className="max-h-(--available-height) w-32 max-w-(--available-width) overflow-y-auto rounded-card border border-border bg-popover p-1 text-popover-foreground shadow-sm outline-none">
            <Menu.Group>
              <Menu.Item
                className="flex min-h-10 cursor-pointer items-center rounded-card px-2.5 py-2 text-sm outline-none select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground"
                onClick={onSignOut}
              >
                Sign out
              </Menu.Item>
            </Menu.Group>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}
