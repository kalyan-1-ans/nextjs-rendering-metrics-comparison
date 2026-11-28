import { mobileViewport } from '../../.storybook/viewports'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Heading } from './heading'
const meta = {
  title: 'Typography/Heading',
  component: Heading,
  argTypes: {
    children: { control: 'text' },
    as: { control: 'select', options: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] },
    size: { control: 'select', options: ['hero', 'title', 'page', 'section', 'card'] },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A heading whose semantic level and visual size can be chosen independently. The hero, title, and page sizes scale down on mobile; section and card sizes remain fixed.',
      },
    },
    controls: { include: ['children', 'as', 'size'] },
  },
  args: { children: 'A few good things to eat.', as: 'h2', size: 'section' },
} satisfies Meta<typeof Heading>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Hero: Story = { args: { as: 'h1', size: 'hero' } }
export const Title: Story = { args: { as: 'h1', size: 'title' } }
export const Page: Story = {
  args: { as: 'h1', size: 'page', children: 'Good food. A little less overthinking.' },
}
export const Card: Story = { args: { as: 'h3', size: 'card' } }

export const Mobile: Story = {
  ...mobileViewport,
  args: { size: 'hero', as: 'h1' },
  parameters: {
    ...mobileViewport.parameters,
    docs: {
      description: {
        story: 'The hero heading uses 32px type on mobile and grows to 54px from 640px.',
      },
    },
  },
}
