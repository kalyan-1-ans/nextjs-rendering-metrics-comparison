import { mobileViewport } from '../../.storybook/viewports'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { PageTimestamps } from './page-timestamps'
const meta = {
  title: 'Data display/PageTimestamps',
  component: PageTimestamps,
  argTypes: {
    createdAt: { control: 'text' },
    updatedAt: { control: 'text' },
    renderedAt: { control: 'text' },
    labels: { control: 'object' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Shows available created, updated, and rendered dates in Australia/Brisbane time. Entries wrap onto additional rows on narrow screens; missing or invalid dates are omitted.',
      },
    },
    controls: { include: ['createdAt', 'updatedAt', 'renderedAt', 'labels'] },
  },
  args: {
    labels: { created: 'Created', updated: 'Updated', rendered: 'Rendered' },
    createdAt: '2026-11-20T00:00:00Z',
    updatedAt: '2026-11-24T04:30:00Z',
    renderedAt: '2026-11-25T05:00:00Z',
  },
} satisfies Meta<typeof PageTimestamps>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const CreatedOnly: Story = { args: { updatedAt: undefined, renderedAt: undefined } }
export const CustomLabels: Story = {
  args: { labels: { created: 'Published', updated: 'Last edited', rendered: 'Page generated' } },
}
export const MissingDates: Story = {
  args: { createdAt: undefined, updatedAt: undefined, renderedAt: undefined },
}
export const InvalidDate: Story = {
  args: { createdAt: 'invalid', updatedAt: undefined, renderedAt: undefined },
}

export const Mobile: Story = {
  ...mobileViewport,
  parameters: {
    ...mobileViewport.parameters,
    docs: {
      description: {
        story:
          'Timestamp entries wrap onto additional rows rather than extending beyond the mobile width.',
      },
    },
  },
}
