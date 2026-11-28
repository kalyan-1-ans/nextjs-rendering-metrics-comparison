import { mobileViewport } from '../../.storybook/viewports'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { ContentContainer } from './content-container'
const meta = {
  title: 'Shared layout/ContentContainer',
  component: ContentContainer,
  argTypes: {
    children: { control: 'text' },
    as: { control: 'select', options: ['div', 'main', 'section'] },
    width: { control: 'select', options: ['content', 'wide'] },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Centers content within the content or wide maximum width. Side gutters are 24px on mobile and 32px from 640px; use it to align sections across a page.',
      },
    },
    layout: 'fullscreen',
    controls: { include: ['children', 'as', 'width'] },
  },
  args: {
    as: 'div',
    width: 'content',
    className: 'bg-muted py-8',
    children: 'A centered content area with responsive gutters.',
  },
} satisfies Meta<typeof ContentContainer>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Wide: Story = { args: { width: 'wide' } }

export const Mobile: Story = {
  ...mobileViewport,
  parameters: {
    ...mobileViewport.parameters,
    docs: {
      description: {
        story: 'The mobile container keeps 24px side gutters instead of the 32px desktop gutters.',
      },
    },
  },
}
