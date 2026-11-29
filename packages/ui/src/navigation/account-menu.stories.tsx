import type { Meta, StoryObj } from '@storybook/react-vite'
import { action } from 'storybook/actions'
import { AccountMenu } from './account-menu'

const meta = {
  title: 'Navigation/AccountMenu',
  component: AccountMenu,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'An initial avatar and chevron form one account-menu button with a 44px-high click target. The avatar is 24px below 640px and 28px on larger screens; the chevron circle stays 20px. Use an accessible account name, such as “Account menu for Kalyan”. Its only action is Sign out; the app owns that action. The menu manages opening and dismissal internally. The 128px-wide portaled menu aligns to the button, adjusts to available space, and keeps 16px clear of viewport edges. Native button attributes, events, and refs are forwarded, except disabled and the fixed button type.',
      },
    },
    controls: { include: ['initial'] },
  },
  argTypes: {
    initial: { control: 'text' },
  },
  args: {
    initial: 'K',
    'aria-label': 'Account menu for Kalyan',
    onSignOut: action('onSignOut'),
  },
} satisfies Meta<typeof AccountMenu>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Open: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Automatically clicks the account button to show its Sign out menu.',
      },
    },
  },
  play: ({ canvasElement }) => {
    const trigger = canvasElement.querySelector<HTMLButtonElement>('button[aria-haspopup="menu"]')!
    trigger.click()
  },
}
