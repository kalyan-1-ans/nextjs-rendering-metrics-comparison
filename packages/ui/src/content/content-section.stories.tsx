import type { Meta, StoryObj } from '@storybook/react-vite'
import { ContentSection } from './content-section'

const meta = {
  title: 'Content/ContentSection',
  component: ContentSection,
  argTypes: {
    heading: { control: 'text' },
    paragraphs: { control: 'object' },
    section: {
      control: false,
      description:
        'Alternative to heading and paragraphs: a section with { text, id? } paragraph entries.',
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Pairs a heading with plain-text paragraphs, each rendered separately. Pass either section={section} with a heading and { text, id? } paragraph entries, or separate heading and paragraphs (string array) props. These forms are mutually exclusive. React key remains an element attribute. Preserves line breaks within each paragraph; heading size and text line heights adjust for smaller screens.',
      },
    },
    controls: { include: ['heading', 'paragraphs'] },
  },
  args: {
    heading: 'Nothing fancy. That’s the idea.',
    paragraphs: [
      'Small bites is about everyday food: a reliable bowl of pasta, a better lunch, and simple ingredients that work well together.',
      'Short recommendations, a few useful tips, and no long stories before the good part.',
    ],
  },
} satisfies Meta<typeof ContentSection>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
