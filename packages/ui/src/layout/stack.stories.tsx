import { mobileViewport } from '../../.storybook/viewports'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Heading } from '../typography/heading'
import { Text } from '../typography/text'
import { Stack } from './stack'

const meta = {
  title: 'Shared layout/Stack',
  component: Stack,
  argTypes: {
    gap: { control: 'select', options: ['none', 'xs', 'sm', 'md', 'lg', 'xl'] },
    align: { control: 'select', options: ['start', 'center', 'end', 'stretch'] },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A vertical layout utility with consistent gap and alignment options. The xl gap is responsive: 48px below 640px and 64px on larger screens; other gaps stay fixed.',
      },
    },
    controls: { include: ['gap', 'align'] },
  },
  args: {
    gap: 'md',
    align: 'stretch',
    children: (
      <>
        <Heading>Good food, simply put.</Heading>
        <Text tone="muted">A few useful ideas for your next meal.</Text>
      </>
    ),
  },
} satisfies Meta<typeof Stack>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const SmallGap: Story = { args: { gap: 'sm' } }
export const Centered: Story = { args: { align: 'center' } }

export const Mobile: Story = {
  ...mobileViewport,
  args: { gap: 'xl' },
  parameters: {
    ...mobileViewport.parameters,
    docs: {
      description: { story: 'The xl gap is 48px on mobile instead of the 64px desktop gap.' },
    },
  },
}
