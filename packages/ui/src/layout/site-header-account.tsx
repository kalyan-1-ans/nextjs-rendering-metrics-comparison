import { Skeleton } from '../feedback/skeleton'
import { AccountMenu } from '../navigation/account-menu'
import { TextLink, type TextLinkProps } from '../navigation/text-link'

export type SiteHeaderAccountProps = Pick<TextLinkProps, 'linkComponent'> & {
  currentHref?: string
  isLoadingAuth?: boolean
  initial?: string
  onSignOut?: () => void
}

export function SiteHeaderAccount({
  currentHref,
  linkComponent,
  isLoadingAuth = false,
  initial,
  onSignOut,
}: SiteHeaderAccountProps) {
  if (isLoadingAuth) {
    return (
      <output className="inline-flex w-24 items-center" aria-label="Checking sign-in status">
        <Skeleton variant="text" width="half" />
      </output>
    )
  }

  if (initial !== undefined && onSignOut) {
    return <AccountMenu initial={initial} aria-label="Account menu" onSignOut={onSignOut} />
  }

  return (
    <TextLink
      href="/login"
      linkComponent={linkComponent}
      aria-current={currentHref === '/login' ? 'page' : undefined}
    >
      Log in / Sign up
    </TextLink>
  )
}
