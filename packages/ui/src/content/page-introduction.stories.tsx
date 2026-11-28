import { mobileViewport } from '../../.storybook/viewports'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { PageIntroduction } from './page-introduction'

const meta = {
  title: 'Content/PageIntroduction',
  component: PageIntroduction,
  argTypes: {
    eyebrow: { control: 'text' },
    heading: { control: 'text' },
    description: { control: 'text' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Introduces a page with an eyebrow, title, and description while preserving authored line breaks. The title and body typography adapt to smaller screens.',
      },
    },
    controls: { include: ['eyebrow', 'heading', 'description'] },
  },
  args: {
    eyebrow: 'ABOUT SMALL BITES',
    heading: 'Good food.\nA little less overthinking.',
    description:
      'A small collection of things worth eating,\nfor people who just want a good meal.',
  },
} satisfies Meta<typeof PageIntroduction>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}

export const Mobile: Story = {
  ...mobileViewport,
  parameters: {
    ...mobileViewport.parameters,
    docs: {
      description: {
        story:
          'Page title and description use their mobile typography while preserving authored line breaks.',
      },
    },
  },
}
