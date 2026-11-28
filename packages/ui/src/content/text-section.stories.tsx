import { mobileViewport } from '../../.storybook/viewports'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { TextSection } from './text-section'

const meta = {
  title: 'Content/TextSection',
  component: TextSection,
  argTypes: {
    heading: { control: 'text' },
    body: { control: 'text' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Pairs a section heading with plain-text body copy and preserves line breaks. Its heading size and text line heights adjust for smaller screens.',
      },
    },
    controls: { include: ['heading', 'body'] },
  },
  args: {
    heading: 'Nothing fancy. That’s the idea.',
    body: 'Small bites is about everyday food: a reliable bowl of pasta, a better lunch, and simple ingredients that work well together. Short recommendations, a few useful tips, and no long stories before the good part.',
  },
} satisfies Meta<typeof TextSection>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}

export const Mobile: Story = {
  ...mobileViewport,
  parameters: {
    ...mobileViewport.parameters,
    docs: {
      description: {
        story: 'The section heading uses its smaller mobile size and the body reflows naturally.',
      },
    },
  },
}
