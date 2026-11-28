import type { Meta, StoryObj } from '@storybook/react-vite'
import { useId } from 'react'
import { Label } from './label'
import { TextInput } from './text-input'

const meta = {
  title: 'Forms and Input/Label',
  component: Label,
  args: { children: 'Email address' },
  argTypes: { children: { control: 'text' } },
  parameters: {
    controls: { include: ['children'] },
    docs: {
      description: {
        component:
          'A native visible label for an input. Match htmlFor to the control id; no FormField is required. It forwards native label attributes and refs. Text is 16px on mobile and 14px from 640px. Checkbox supplies its own option label through children.',
      },
    },
  },
  render: function Render(args) {
    const id = useId()
    return (
      <div className="grid max-w-sm gap-2">
        <Label {...args} htmlFor={id} />
        <TextInput id={id} type="email" placeholder="you@example.com" />
      </div>
    )
  },
} satisfies Meta<typeof Label>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
