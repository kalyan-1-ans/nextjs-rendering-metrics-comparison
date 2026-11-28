import type { Meta, StoryObj } from '@storybook/react-vite'
import { ContentContainer } from './content-container'
const meta = {
  title: 'Layout/ContentContainer',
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
          'Centers content within the content or wide maximum width. Side gutters are 16px on mobile and 32px from 640px. Nested containers reuse the outer mobile gutter instead of adding padding; use it to align sections across a page.',
      },
    },
    layout: 'fullscreen',
    controls: { include: ['children', 'as', 'width'] },
  },
  decorators: [
    (Story) => (
      <div className="bg-muted py-8">
        <Story />
      </div>
    ),
  ],
  args: {
    children: 'A centered content area with responsive gutters.',
  },
} satisfies Meta<typeof ContentContainer>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Wide: Story = { args: { width: 'wide' } }
export const Nested: Story = {
  decorators: [
    (Story) => (
      <ContentContainer>
        <Story />
      </ContentContainer>
    ),
  ],
}
