import { mobileViewport } from '../../.storybook/viewports'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { HeroBanner } from './hero-banner'
const meta = {
  title: 'Content/HeroBanner',
  component: HeroBanner,
  argTypes: {
    eyebrow: { control: 'text' },
    heading: { control: 'text' },
    description: { control: 'text' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'The main introduction for a landing page. It uses a green inset panel and larger heading from 640px, and a plain introduction with smaller typography and spacing on mobile.',
      },
    },
    layout: 'fullscreen',
    controls: { include: ['eyebrow', 'heading', 'description'] },
  },
  args: {
    eyebrow: 'GOOD FOOD. NO FUSS.',
    heading: 'A few good things to eat.',
    description:
      'Simple recommendations for everyday cravings.\nNothing fancy. Just food worth making.',
  },
} satisfies Meta<typeof HeroBanner>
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
          'The green desktop panel becomes a plain introduction with smaller mobile typography and spacing.',
      },
    },
  },
}
export const LongContent: Story = {
  args: {
    heading: 'Simple food for the days when you need a little inspiration.',
    description: 'A few thoughtful recommendations.\nIngredients you know, and meals worth making.',
  },
}
