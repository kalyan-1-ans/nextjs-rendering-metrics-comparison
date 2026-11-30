import type { Meta, StoryObj } from '@storybook/react-vite'
import { SelectionFormSkeleton } from './selection-form-skeleton'

const meta = {
  title: 'Feedback/SelectionFormSkeleton',
  component: SelectionFormSkeleton,
  args: {
    groups: [
      { optionCount: 5, optionStyle: 'pill' },
      { optionCount: 2, optionStyle: 'rectangle' },
    ],
  },
  argTypes: {
    groups: { control: 'object' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A decorative placeholder for selection forms with an introduction and one or more option groups. Set each group’s option count and pill or rectangle style. Options wrap on smaller screens. The skeleton is hidden from assistive technology; pair it with an accessible loading status.',
      },
    },
    controls: { include: ['groups'] },
  },
} satisfies Meta<typeof SelectionFormSkeleton>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
