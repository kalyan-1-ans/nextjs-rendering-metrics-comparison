import type { Meta, StoryObj } from '@storybook/react-vite'
import { action } from 'storybook/actions'
import { SiteHeaderAccount } from './site-header-account'

const meta = {
  title: 'Layout/SiteHeaderAccount',
  component: SiteHeaderAccount,
  parameters: {
    docs: {
      description: {
        component:
          'Displays the account control for a site header. Use it in the header account slot when the app owns session state. It shows the login link by default, a skeleton while the session is loading, and an account menu when given an initial and sign-out handler.',
      },
    },
    controls: { include: ['currentHref', 'isLoadingAuth', 'initial'] },
  },
  argTypes: {
    currentHref: { control: 'text' },
    isLoadingAuth: { control: 'boolean' },
    initial: { control: 'text' },
  },
  args: { onSignOut: action('onSignOut') },
} satisfies Meta<typeof SiteHeaderAccount>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Loading: Story = { args: { isLoadingAuth: true } }
export const SignedIn: Story = { args: { initial: 'K' } }
