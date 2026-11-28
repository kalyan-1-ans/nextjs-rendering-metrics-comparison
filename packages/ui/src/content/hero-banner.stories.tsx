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
          'The main introduction for a landing page. It keeps its green panel and light text across viewport sizes. Below 640px, the heading is 32px with 24px horizontal and 32px vertical panel padding. Larger screens use a 54px heading with 44px horizontal and 48px vertical padding.',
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
export const LongContent: Story = {
  args: {
    heading: 'Simple food for the days when you need a little inspiration.',
    description: 'A few thoughtful recommendations.\nIngredients you know, and meals worth making.',
  },
}
