import type { Meta, StoryObj } from '@storybook/react-vite'
import { Heading } from '../typography/heading'
import { Text } from '../typography/text'
import { Stack } from './stack'

const meta = {
  title: 'Layout/Stack',
  component: Stack,
  argTypes: {
    gap: {
      control: 'select',
      options: ['none', 'xs', 'compact', 'sm', 'controls', 'field', 'md', 'section', 'lg', 'xl'],
    },
    align: { control: 'select', options: ['start', 'center', 'end', 'stretch'] },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A layout utility with consistent gap and alignment options. The section gap is 24px below 640px and 38px on larger screens; xl uses 32px and 64px respectively. Other gaps stay fixed.',
      },
    },
    controls: { include: ['gap', 'align'] },
  },
  args: {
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
export const SectionGap: Story = { args: { gap: 'section' } }
export const ExtraLargeGap: Story = { args: { gap: 'xl' } }
export const Centered: Story = { args: { align: 'center' } }
